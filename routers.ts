import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(2),
          email: z.string().email(),
          phone: z.string().optional(),
          serviceType: z.string().min(1),
          message: z.string().min(10),
        })
      )
      .mutation(async ({ input }) => {
        const { createContactSubmission } = await import("./db");
        const { notifyOwner } = await import("./_core/notification");
        
        await createContactSubmission({
          name: input.name,
          email: input.email,
          phone: input.phone,
          serviceType: input.serviceType,
          message: input.message,
        });
        
        // Send notification to owner
        try {
          await notifyOwner({
            title: `New Contact Form Submission from ${input.name}`,
            content: `Email: ${input.email}\nPhone: ${input.phone || "N/A"}\nService: ${input.serviceType}\n\nMessage:\n${input.message}`,
          });
        } catch (error) {
          console.error("Failed to notify owner:", error);
        }
        
        return { success: true };
      }),
  }),
  portfolio: router({
    list: publicProcedure.query(async () => {
      const { getPortfolioProjects } = await import("./db");
      return await getPortfolioProjects();
    }),
    featured: publicProcedure.query(async () => {
      const { getFeaturedProjects } = await import("./db");
      return await getFeaturedProjects();
    }),
  }),
  testimonials: router({
    list: publicProcedure.query(async () => {
      const { getTestimonials } = await import("./db");
      return await getTestimonials();
    }),
    featured: publicProcedure.query(async () => {
      const { getFeaturedTestimonials } = await import("./db");
      return await getFeaturedTestimonials();
    }),
  }),
});

export type AppRouter = typeof appRouter;
