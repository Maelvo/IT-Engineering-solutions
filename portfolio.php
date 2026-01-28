<?php include 'header.php'; ?>

    <!-- Header -->
    <section style="background: linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%); padding: 60px 0;">
        <div class="container">
            <h1 class="text-gradient">Our Portfolio</h1>
            <p style="font-size: 18px; margin-top: 15px; max-width: 600px;">
                Showcase of our successful IT and Engineering projects delivered to clients worldwide.
            </p>
        </div>
    </section>

    <!-- Filter -->
    <section class="light" style="padding: 40px 0;">
        <div class="container">
            <div style="display: flex; gap: 15px; flex-wrap: wrap; justify-content: center;">
                <button class="btn btn-primary" onclick="filterProjects('all')">All Projects</button>
                <button class="btn btn-secondary" onclick="filterProjects('web')">Web Development</button>
                <button class="btn btn-secondary" onclick="filterProjects('cloud')">Cloud Solutions</button>
                <button class="btn btn-secondary" onclick="filterProjects('engineering')">Engineering</button>
                <button class="btn btn-secondary" onclick="filterProjects('security')">Cybersecurity</button>
            </div>
        </div>
    </section>

    <!-- Projects Grid -->
    <section class="light">
        <div class="container">
            <div class="grid grid-3" id="projectsGrid">
                <!-- Projects will be populated by JavaScript -->
            </div>
        </div>
    </section>

    <!-- Stats -->
    <section class="dark">
        <div class="container">
            <div class="grid grid-4">
                <div class="card" style="text-align: center;">
                    <h2 style="color: var(--primary); font-size: 48px; margin-bottom: 10px;">500+</h2>
                    <p>Projects Completed</p>
                </div>
                <div class="card" style="text-align: center;">
                    <h2 style="color: var(--primary); font-size: 48px; margin-bottom: 10px;">150+</h2>
                    <p>Team Members</p>
                </div>
                <div class="card" style="text-align: center;">
                    <h2 style="color: var(--primary); font-size: 48px; margin-bottom: 10px;">50+</h2>
                    <p>Industries Served</p>
                </div>
                <div class="card" style="text-align: center;">
                    <h2 style="color: var(--primary); font-size: 48px; margin-bottom: 10px;">98%</h2>
                    <p>Client Satisfaction</p>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA -->
    <section style="background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%); color: white; text-align: center;">
        <div class="container">
            <h2 style="color: white; margin-bottom: 20px;">Ready to Start Your Project?</h2>
            <p style="color: rgba(255,255,255,0.9); font-size: 18px; margin-bottom: 30px; max-width: 600px; margin-left: auto; margin-right: auto;">
                Let's discuss how we can deliver similar results for your organization.
            </p>
            <a href="contact.php" class="btn" style="background: white; color: var(--primary); font-weight: 700;">Get in Touch</a>
        </div>
    </section>

    <script>
        const projects = [
            {
                id: 1,
                title: "E-Commerce Platform Redesign",
                category: "web",
                description: "Complete redesign and modernization of a legacy e-commerce platform, resulting in 40% increase in conversion rates.",
                technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
                client: "TechRetail Inc.",
                featured: true
            },
            {
                id: 2,
                title: "Cloud Migration Project",
                category: "cloud",
                description: "Successfully migrated 500+ applications to AWS cloud infrastructure with zero downtime.",
                technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
                client: "Global Finance Corp",
                featured: true
            },
            {
                id: 3,
                title: "Security Infrastructure Overhaul",
                category: "security",
                description: "Implemented comprehensive security framework protecting against advanced threats and ensuring compliance.",
                technologies: ["Cybersecurity", "Compliance", "Penetration Testing"],
                client: "Healthcare Systems Ltd",
                featured: true
            },
            {
                id: 4,
                title: "IoT Device Management System",
                category: "web",
                description: "Developed a real-time IoT device management platform handling 10,000+ connected devices.",
                technologies: ["Node.js", "MongoDB", "MQTT", "React"],
                client: "Smart Industries Inc",
                featured: false
            },
            {
                id: 5,
                title: "Mechanical Design & Analysis",
                category: "engineering",
                description: "Complete mechanical design and FEA analysis for automotive component optimization.",
                technologies: ["CAD", "FEA", "MATLAB", "SolidWorks"],
                client: "AutoTech Solutions",
                featured: false
            },
            {
                id: 6,
                title: "Real-time Analytics Dashboard",
                category: "web",
                description: "Built a real-time analytics dashboard processing 1M+ events per day with sub-second latency.",
                technologies: ["React", "Apache Kafka", "Elasticsearch", "Python"],
                client: "DataFlow Analytics",
                featured: false
            }
        ];

        function renderProjects(filter = 'all') {
            const grid = document.getElementById('projectsGrid');
            grid.innerHTML = '';

            const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);

            filtered.forEach(project => {
                const card = document.createElement('div');
                card.className = 'card';
                card.style.overflow = 'hidden';
                card.style.display = 'flex';
                card.style.flexDirection = 'column';

                const techList = project.technologies.slice(0, 3).map(tech => 
                    `<span style="display: inline-block; background: var(--primary); color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; margin-right: 8px; margin-bottom: 8px;">${tech}</span>`
                ).join('');

                card.innerHTML = `
                    <div style="background: linear-gradient(135deg, rgba(30, 64, 175, 0.1) 0%, rgba(8, 145, 178, 0.1) 100%); height: 200px; display: flex; align-items: center; justify-content: center; font-size: 60px; position: relative;">
                        ${project.featured ? '<div style="position: absolute; top: 15px; right: 15px; background: var(--primary); color: white; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 600;">Featured</div>' : ''}
                        📁
                    </div>
                    <h3 style="margin-top: 20px;">${project.title}</h3>
                    <p style="font-size: 14px; color: var(--primary); font-weight: 600; margin-bottom: 10px;">${project.client}</p>
                    <p style="flex: 1; margin-bottom: 15px;">${project.description}</p>
                    <div style="margin-bottom: 15px;">${techList}</div>
                    <div style="display: flex; gap: 10px;">
                        <button class="btn btn-secondary" style="flex: 1; padding: 8px;">Case Study</button>
                        <button class="btn btn-secondary" style="flex: 1; padding: 8px;">View</button>
                    </div>
                `;

                grid.appendChild(card);
            });
        }

        function filterProjects(category) {
            renderProjects(category);
        }

        // Initial render
        renderProjects();
    </script>

<?php include 'footer.php'; ?>
