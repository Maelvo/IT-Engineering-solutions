import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Zap, Shield, Briefcase, TrendingUp, Users, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const itServices = [
  {
    title: "Web Development",
    icon: Code,
    description: "Modern, responsive web applications built with cutting-edge technologies",
    features: [
      "React, Vue, and Angular expertise",
      "Full-stack development capabilities",
      "Progressive Web Applications (PWA)",
      "API development and integration",
      "Performance optimization",
      "SEO-friendly architecture"
    ]
  },
  {
    title: "Cloud Solutions",
    icon: Zap,
    description: "Scalable cloud infrastructure and migration services",
    features: [
      "AWS, Azure, and Google Cloud expertise",
      "Infrastructure as Code (IaC)",
      "Cloud migration and optimization",
      "Serverless architecture design",
      "Cost optimization strategies",
      "Multi-cloud management"
    ]
  },
  {
    title: "Cybersecurity",
    icon: Shield,
    description: "Comprehensive security solutions to protect your digital assets",
    features: [
      "Security audits and assessments",
      "Penetration testing",
      "Compliance management (GDPR, HIPAA, ISO)",
      "Incident response planning",
      "Security awareness training",
      "Zero-trust architecture implementation"
    ]
  },
  {
    title: "IT Consulting",
    icon: Briefcase,
    description: "Strategic technology consulting aligned with business objectives",
    features: [
      "Digital transformation strategy",
      "Technology roadmap development",
      "Legacy system modernization",
      "IT governance and compliance",
      "Change management support",
      "ROI optimization"
    ]
  }
];

const engineeringServices = [
  {
    title: "Software Engineering",
    icon: TrendingUp,
    description: "Custom software solutions engineered for reliability and scalability",
    features: [
      "Enterprise application development",
      "Microservices architecture",
      "DevOps and CI/CD pipelines",
      "Quality assurance and testing",
      "Technical documentation",
      "Maintenance and support"
    ]
  },
  {
    title: "Mechanical Engineering",
    icon: Users,
    description: "Specialized mechanical engineering for complex projects",
    features: [
      "CAD design and modeling",
      "Finite Element Analysis (FEA)",
      "Product development",
      "Manufacturing optimization",
      "Technical specifications",
      "Quality assurance"
    ]
  },
  {
    title: "Electrical Engineering",
    icon: Zap,
    description: "Comprehensive electrical engineering solutions",
    features: [
      "Circuit design and analysis",
      "Power systems engineering",
      "Control systems design",
      "PCB layout and design",
      "Testing and validation",
      "Regulatory compliance"
    ]
  },
  {
    title: "Civil Engineering",
    icon: Briefcase,
    description: "Infrastructure and construction engineering expertise",
    features: [
      "Structural design and analysis",
      "Project planning and management",
      "Building information modeling (BIM)",
      "Site surveys and assessments",
      "Construction supervision",
      "Regulatory compliance"
    ]
  }
];

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-background via-background to-secondary/10 pt-20 md:pt-32 pb-12 md:pb-16 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Comprehensive IT and Engineering solutions designed to drive your business forward and solve complex challenges.
          </p>
        </div>
      </section>

      {/* IT Services */}
      <section className="section-padding bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">IT Services</h2>
            <p className="text-lg text-muted-foreground">
              Cutting-edge information technology solutions to modernize your business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {itServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Card key={idx} className="hover-lift border-border bg-card">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.features.map((feature, fidx) => (
                        <li key={fidx} className="flex gap-3 items-start">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm md:text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Services */}
      <section className="section-padding bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Engineering Services</h2>
            <p className="text-lg text-muted-foreground">
              Expert engineering solutions across multiple disciplines for complex technical challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {engineeringServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Card key={idx} className="hover-lift border-border bg-background">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-secondary/10 rounded-lg">
                        <Icon className="h-6 w-6 text-secondary" />
                      </div>
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.features.map((feature, fidx) => (
                        <li key={fidx} className="flex gap-3 items-start">
                          <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                          <span className="text-sm md:text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A structured approach to deliver exceptional results on every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", desc: "Understanding your needs and objectives" },
              { step: "02", title: "Planning", desc: "Developing comprehensive strategy and roadmap" },
              { step: "03", title: "Execution", desc: "Implementing solutions with precision" },
              { step: "04", title: "Support", desc: "Ongoing maintenance and optimization" }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <Card className="border-border bg-card h-full">
                  <CardContent className="pt-6">
                    <div className="text-4xl font-bold text-primary/20 mb-2">{item.step}</div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-primary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary/10 to-secondary/10 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss which services are right for your organization and how we can help you achieve your goals.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
