import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, FileText, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web Development" },
  { id: "cloud", label: "Cloud Solutions" },
  { id: "engineering", label: "Engineering" },
  { id: "security", label: "Cybersecurity" }
];

// Sample portfolio data
const sampleProjects = [
  {
    id: 1,
    title: "E-Commerce Platform Redesign",
    category: "web",
    description: "Complete redesign and modernization of a legacy e-commerce platform, resulting in 40% increase in conversion rates.",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
    client: "TechRetail Inc.",
    image: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=300&fit=crop",
    featured: true
  },
  {
    id: 2,
    title: "Cloud Migration Project",
    category: "cloud",
    description: "Successfully migrated 500+ applications to AWS cloud infrastructure with zero downtime.",
    technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
    client: "Global Finance Corp",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop",
    featured: true
  },
  {
    id: 3,
    title: "Security Infrastructure Overhaul",
    category: "security",
    description: "Implemented comprehensive security framework protecting against advanced threats and ensuring compliance.",
    technologies: ["Cybersecurity", "Compliance", "Penetration Testing"],
    client: "Healthcare Systems Ltd",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=300&fit=crop",
    featured: true
  },
  {
    id: 4,
    title: "IoT Device Management System",
    category: "web",
    description: "Developed a real-time IoT device management platform handling 10,000+ connected devices.",
    technologies: ["Node.js", "MongoDB", "MQTT", "React"],
    client: "Smart Industries Inc",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    featured: false
  },
  {
    id: 5,
    title: "Mechanical Design & Analysis",
    category: "engineering",
    description: "Complete mechanical design and FEA analysis for automotive component optimization.",
    technologies: ["CAD", "FEA", "MATLAB", "SolidWorks"],
    client: "AutoTech Solutions",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&h=300&fit=crop",
    featured: false
  },
  {
    id: 6,
    title: "Real-time Analytics Dashboard",
    category: "web",
    description: "Built a real-time analytics dashboard processing 1M+ events per day with sub-second latency.",
    technologies: ["React", "Apache Kafka", "Elasticsearch", "Python"],
    client: "DataFlow Analytics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    featured: false
  }
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { data: projects = [] } = trpc.portfolio.list.useQuery();

  const filteredProjects = selectedCategory === "all"
    ? sampleProjects
    : sampleProjects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-background via-background to-secondary/10 pt-20 md:pt-32 pb-12 md:pb-16 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Portfolio</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Showcase of our successful IT and Engineering projects delivered to clients worldwide.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-background border-b border-border py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {categories.map(cat => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                className={selectedCategory === cat.id ? "bg-primary text-primary-foreground" : ""}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <Card key={project.id} className="hover-lift border-border bg-card overflow-hidden flex flex-col">
                <div className="relative h-48 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {project.featured && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Featured</Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                  <CardDescription className="text-sm">{project.client}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <Button size="sm" variant="outline" className="flex-1">
                      <FileText className="h-4 w-4 mr-2" />
                      Case Study
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "150+", label: "Team Members" },
              { number: "50+", label: "Industries Served" },
              { number: "98%", label: "Client Satisfaction" }
            ].map((stat, idx) => (
              <Card key={idx} className="border-border bg-background text-center">
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary/10 to-secondary/10 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can deliver similar results for your organization.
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
