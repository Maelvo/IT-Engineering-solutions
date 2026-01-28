import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code, Zap, Shield, Users, Briefcase, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/10 pt-20 md:pt-32 pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                  <span className="gradient-text">Transform Your Vision</span>
                  <br />
                  Into Reality
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Expert IT and Engineering solutions tailored to elevate your business. From cutting-edge software to robust infrastructure, we deliver excellence.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/contact">
                  <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Explore Services
                  </Button>
                </Link>
              </div>

              <div className="flex gap-8 pt-4 text-sm text-muted-foreground">
                <div>
                  <p className="font-semibold text-foreground">500+</p>
                  <p>Projects Completed</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">98%</p>
                  <p>Client Satisfaction</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">15+</p>
                  <p>Years Experience</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-3xl"></div>
                <div className="relative bg-card rounded-2xl p-8 border border-border shadow-xl">
                  <div className="space-y-4">
                    <div className="h-48 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                      <Code className="h-24 w-24 text-primary/30" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold">Innovative Solutions</p>
                      <p className="text-sm text-muted-foreground">Leveraging latest technologies for maximum impact</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive IT and Engineering solutions designed to drive your business forward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* IT Services */}
            <Card className="hover-lift border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Code className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Web Development</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Modern, responsive web applications built with cutting-edge technologies for optimal performance and user experience.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover-lift border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Zap className="h-6 w-6 text-secondary" />
                  </div>
                  <CardTitle className="text-xl">Cloud Solutions</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Scalable cloud infrastructure and migration services to modernize your operations and reduce costs.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover-lift border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">Cybersecurity</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover-lift border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">IT Consulting</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Strategic technology consulting to align your IT infrastructure with business objectives and maximize ROI.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover-lift border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-secondary" />
                  </div>
                  <CardTitle className="text-xl">Software Engineering</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Custom software solutions engineered for reliability, scalability, and long-term maintainability.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover-lift border-border bg-card">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">Engineering Services</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Specialized engineering expertise in mechanical, electrical, and civil domains for complex projects.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" variant="outline">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Us</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10">
                      <ArrowRight className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Expert Team</h3>
                    <p className="text-muted-foreground">Highly skilled professionals with years of industry experience</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary/10">
                      <ArrowRight className="h-5 w-5 text-secondary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Proven Track Record</h3>
                    <p className="text-muted-foreground">500+ successful projects delivered across diverse industries</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/10">
                      <ArrowRight className="h-5 w-5 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Cutting-Edge Technology</h3>
                    <p className="text-muted-foreground">Always leveraging the latest tools and frameworks</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10">
                      <ArrowRight className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">24/7 Support</h3>
                    <p className="text-muted-foreground">Dedicated support team available whenever you need us</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-3xl"></div>
                <div className="relative bg-background rounded-2xl p-8 border border-border shadow-xl">
                  <div className="space-y-6">
                    <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg"></div>
                    <div className="h-32 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-lg"></div>
                    <div className="h-32 bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary/10 to-secondary/10 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with innovative IT and Engineering solutions.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Contact Us Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
