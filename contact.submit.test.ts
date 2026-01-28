import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";

describe("contact.submit", () => {
  it("successfully submits a contact form with valid data", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.contact.submit({
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 (555) 123-4567",
      serviceType: "web-development",
      message: "I'm interested in your web development services for my new project.",
    });

    expect(result).toEqual({ success: true });
  });

  it("rejects submission with missing required fields", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    try {
      await caller.contact.submit({
        name: "",
        email: "john@example.com",
        phone: "",
        serviceType: "web-development",
        message: "Test message",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("rejects submission with invalid email", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    try {
      await caller.contact.submit({
        name: "John Doe",
        email: "invalid-email",
        phone: "",
        serviceType: "web-development",
        message: "Test message with minimum length",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("rejects submission with short message", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    try {
      await caller.contact.submit({
        name: "John Doe",
        email: "john@example.com",
        phone: "",
        serviceType: "web-development",
        message: "Short",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("accepts optional phone number", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });

    const result = await caller.contact.submit({
      name: "Jane Smith",
      email: "jane@example.com",
      serviceType: "cloud-solutions",
      message: "We need help migrating our infrastructure to the cloud.",
    });

    expect(result).toEqual({ success: true });
  });
});
