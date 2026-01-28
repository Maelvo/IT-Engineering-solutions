import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Testimonials() {
      const { data: testimonials = [] } = trpc.testimonials.featured.useQuery() as any;

  const sampleTestimonials = [
    {
      id: 1,
      clientName: "John Smith",
      clientCompany: "TechRetail Inc.",
      clientRole: "CEO",
      content: "Working with this team was exceptional. They delivered our project on time and exceeded our expectations. Highly recommended!",
      rating: 5
    },
    {
      id: 2,
      clientName: "Sarah Johnson",
      clientCompany: "Global Finance Corp",
      clientRole: "CTO",
      content: "Their cloud migration expertise was invaluable. The process was smooth and our operations are now running more efficiently than ever.",
      rating: 5
    },
    {
      id: 3,
      clientName: "Michael Chen",
      clientCompany: "Healthcare Systems Ltd",
      clientRole: "IT Director",
      content: "Outstanding cybersecurity solutions. The team's attention to detail and commitment to compliance gave us complete peace of mind.",
      rating: 5
    },
    {
      id: 4,
      clientName: "Emily Rodriguez",
      clientCompany: "Smart Industries Inc",
      clientRole: "Operations Manager",
      content: "Their IoT platform has transformed how we manage our devices. Support team is always responsive and helpful.",
      rating: 5
    }
  ];

  const displayTestimonials = testimonials.length > 0 ? testimonials : sampleTestimonials;

  return (
    <section className="section-padding bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by hundreds of organizations worldwide to deliver exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayTestimonials.map((testimonial: any) => (
            <Card key={testimonial.id} className="border-border bg-card hover-lift">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  "{testimonial.content}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-sm">{testimonial.clientName}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.clientRole}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.clientCompany}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
