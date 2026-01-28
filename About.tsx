import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Users, Target, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We are committed to delivering the highest quality solutions and services to our clients."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe in working closely with our clients to understand and exceed their expectations."
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We continuously embrace new technologies and methodologies to stay ahead of the curve."
  },
  {
    icon: Award,
    title: "Integrity",
    description: "We operate with transparency and honesty in all our business relationships and dealings."
  }
];

const teamMembers = [
  {
    name: "John Anderson",
    role: "Chief Executive Officer",
    expertise: "Strategic Leadership, Digital Transformation"
  },
  {
    name: "Sarah Mitchell",
    role: "Chief Technology Officer",
    expertise: "Cloud Architecture, Software Engineering"
  },
  {
    name: "Michael Chen",
    role: "Head of Engineering",
    expertise: "Mechanical & Electrical Engineering"
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Cybersecurity",
    expertise: "Security Solutions, Compliance"
  },
  {
    name: "David Thompson",
    role: "Project Manager",
    expertise: "Project Delivery, Client Relations"
  },
  {
    name: "Lisa Park",
    role: "Solutions Architect",
    expertise: "System Design, Infrastructure"
  }
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-background via-background to-secondary/10 pt-20 md:pt-32 pb-12 md:pb-16 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Delivering innovative IT and Engineering solutions for over 15 years.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2009, our company has grown from a small startup to a leading provider of IT and Engineering services. What started as a vision to deliver exceptional technology solutions has evolved into a comprehensive service offering that serves clients across diverse industries.
                </p>
                <p>
                  Over the past 15 years, we've had the privilege of working with hundreds of organizations, from startups to Fortune 500 companies. Our success is built on a foundation of technical expertise, client-centric approach, and unwavering commitment to excellence.
                </p>
                <p>
                  Today, our team of 150+ professionals continues to push the boundaries of what's possible in IT and Engineering, helping our clients navigate the complexities of digital transformation and achieve their business objectives.
                </p>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-3xl"></div>
                <div className="relative bg-card rounded-2xl p-8 border border-border shadow-xl">
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-24 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg"></div>
                      <div className="h-24 bg-gradient-to-br from-secondary/10 to-accent/10 rounded-lg"></div>
                    </div>
                    <div className="h-32 bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="border-border bg-background">
              <CardHeader>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To empower businesses through innovative IT and Engineering solutions that drive growth, enhance efficiency, and create lasting value. We are dedicated to being our clients' trusted technology partner, delivering excellence in every project we undertake.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-background">
              <CardHeader>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted and innovative provider of IT and Engineering services globally. We envision a future where technology seamlessly enables businesses to achieve their full potential, and where our solutions set the standard for excellence in the industry.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape our culture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <Card key={idx} className="hover-lift border-border bg-card">
                  <CardHeader>
                    <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Leadership Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced professionals dedicated to delivering exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, idx) => (
              <Card key={idx} className="hover-lift border-border bg-background">
                <CardHeader>
                  <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg mb-4"></div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription className="text-base font-semibold text-primary">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold">Expertise:</span> {member.expertise}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise & Achievements */}
      <section className="section-padding bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Expertise</h2>
              <div className="space-y-4">
                {[
                  "15+ years of industry experience",
                  "500+ successful projects delivered",
                  "150+ skilled professionals",
                  "98% client satisfaction rate",
                  "ISO 9001:2015 certified",
                  "24/7 dedicated support team",
                  "Expertise across multiple industries",
                  "Cutting-edge technology adoption"
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-base md:text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="border-border bg-card">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">15+</div>
                  <p className="text-muted-foreground">Years in Business</p>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-secondary mb-2">500+</div>
                  <p className="text-muted-foreground">Projects Completed</p>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-accent mb-2">150+</div>
                  <p className="text-muted-foreground">Team Members</p>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">98%</div>
                  <p className="text-muted-foreground">Client Satisfaction</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary/10 to-secondary/10 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Journey</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Partner with us to transform your business and achieve your strategic objectives.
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
