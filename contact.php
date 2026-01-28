<?php include 'header.php'; ?>

<!-- Hero -->
<section style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3a2e 100%); color: white; padding: 100px 0; text-align: center; position: relative; overflow: hidden;">
    <div style="position: absolute; top: -100px; left: -100px; width: 400px; height: 400px; background: radial-gradient(circle, rgba(0, 212, 106, 0.15), transparent); border-radius: 50%;"></div>
    <div class="container" style="position: relative; z-index: 1;">
        <h1 style="font-size: 72px; font-weight: 900; margin-bottom: 16px;">Get In Touch</h1>
        <p style="font-size: 18px; color: rgba(255,255,255,0.95); max-width: 700px; margin-left: auto; margin-right: auto;">
            Have a question or ready to start your project? We'd love to hear from you.
        </p>
    </div>
</section>

<!-- Contact Form & Info -->
<section style="background: white; padding: 100px 0;">
    <div class="container">
        <div class="grid grid-2" style="gap: 60px;">
            <!-- Contact Form -->
            <div>
                <div style="background: linear-gradient(135deg, #00a651 0%, #00d46a 100%); border-radius: 20px; padding: 40px; margin-bottom: 32px; color: white; box-shadow: 0 12px 40px rgba(0, 166, 81, 0.3); position: relative; overflow: hidden;">
                    <div style="position: absolute; top: -100px; right: -100px; width: 300px; height: 300px; background: radial-gradient(circle, rgba(255,255,255,0.1), transparent); border-radius: 50%;"></div>
                    <div style="position: relative; z-index: 1;">
                        <h2 style="font-size: 48px; font-weight: 900; margin-bottom: 12px; color: white;">💬 Send us a Message</h2>
                        <p style="font-size: 16px; color: rgba(255,255,255,0.95); margin-bottom: 0;">Get instant response via WhatsApp - We're here to help!</p>
                    </div>
                </div>
                <form id="contactForm" style="display: flex; flex-direction: column; gap: 20px;">
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #1a1a2e;">Your Name</label>
                        <input type="text" id="name" name="name" required style="width: 100%; padding: 12px 16px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; font-family: inherit; transition: all 0.3s ease; background: white;">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #1a1a2e;">Email Address</label>
                        <input type="email" id="email" name="email" required style="width: 100%; padding: 12px 16px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; font-family: inherit; transition: all 0.3s ease; background: white;">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #1a1a2e;">Phone Number</label>
                        <input type="tel" id="phone" name="phone" required style="width: 100%; padding: 12px 16px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; font-family: inherit; transition: all 0.3s ease; background: white;">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #1a1a2e;">Service Type</label>
                        <select id="service" name="service" required style="width: 100%; padding: 12px 16px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; font-family: inherit; transition: all 0.3s ease; background: white;">
                            <option value="">Select a service</option>
                            <option value="IT Services">IT Services</option>
                            <option value="Control & Instrumentation">Control & Instrumentation</option>
                            <option value="Software Engineering">Software Engineering</option>
                            <option value="Mechanical Engineering">Mechanical Engineering</option>
                            <option value="Electrical Engineering">Electrical Engineering</option>
                            <option value="Civil Engineering">Civil Engineering</option>
                            <option value="Building Construction">Building Construction</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #1a1a2e;">Message</label>
                        <textarea id="message" name="message" required style="width: 100%; padding: 12px 16px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 14px; font-family: inherit; transition: all 0.3s ease; background: white; min-height: 120px; resize: vertical;"></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="background: linear-gradient(135deg, #00a651, #00d46a); color: white; padding: 14px 32px; font-weight: 900; border: none; cursor: pointer;">Send Message via WhatsApp</button>
                </form>

                <script>
                document.getElementById('contactForm').addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const name = document.getElementById('name').value;
                    const email = document.getElementById('email').value;
                    const phone = document.getElementById('phone').value;
                    const service = document.getElementById('service').value;
                    const message = document.getElementById('message').value;
                    
                    // Format the message for WhatsApp
                    const whatsappMessage = `Hello Maelvo,\n\nI would like to inquire about your services.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nService Type: ${service}\n\nMessage:\n${message}`;
                    
                    // Encode the message for URL
                    const encodedMessage = encodeURIComponent(whatsappMessage);
                    
                    // WhatsApp Business Number (013 690 1477 formatted as +27765295531)
                    const whatsappNumber = '27765295531';
                    
                    // Open WhatsApp with the pre-filled message
                    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
                    
                    // Reset form
                    document.getElementById('contactForm').reset();
                    
                    // Show success message
                    const successMsg = document.createElement('div');
                    successMsg.style.cssText = 'background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%); color: #155724; padding: 16px 20px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #00a651; font-weight: 600; margin-top: 20px;';
                    successMsg.innerHTML = '✓ Redirecting to WhatsApp... Your message will be sent to our team!';
                    document.getElementById('contactForm').parentElement.insertBefore(successMsg, document.getElementById('contactForm'));
                    
                    // Remove success message after 5 seconds
                    setTimeout(() => {
                        successMsg.remove();
                    }, 5000);
                });
                </script>
            </div>

            <!-- Contact Information -->
            <div>
                <h2 style="font-size: 36px; font-weight: 900; color: #1a1a2e; margin-bottom: 32px;">Contact Information</h2>



                <div style="background: linear-gradient(135deg, #1a1a2e, #16213e); border-radius: 16px; padding: 32px; color: white; margin-bottom: 24px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);">
                    <h3 style="font-size: 18px; font-weight: 900; margin-bottom: 12px;">📱 Phone</h3>
                    <p style="font-size: 15px; color: rgba(255,255,255,0.95); line-height: 1.8;">
                        <a href="tel:0765295531" style="color: #00d46a; text-decoration: none; font-weight: 700;">013 690 1477</a>
                    </p>
                </div>

                <div style="background: linear-gradient(135deg, #0f3a2e, #1a5a47); border-radius: 16px; padding: 32px; color: white; margin-bottom: 24px; box-shadow: 0 8px 24px rgba(0, 166, 81, 0.15);">
                    <h3 style="font-size: 18px; font-weight: 900; margin-bottom: 12px;">📠 Fax</h3>
                    <p style="font-size: 15px; color: rgba(255,255,255,0.95); line-height: 1.8;">
                        086 665 0032
                    </p>
                </div>

                <div style="background: linear-gradient(135deg, #00a651, #00d46a); border-radius: 16px; padding: 32px; color: white; box-shadow: 0 8px 24px rgba(0, 166, 81, 0.2);">
                    <h3 style="font-size: 18px; font-weight: 900; margin-bottom: 12px;">📍 Address</h3>
                    <p style="font-size: 15px; color: rgba(255,255,255,0.95); line-height: 1.8; margin-bottom: 16px;">
                        23 Montgomery Street, Ext 5<br>
                        Limpopo & Mpumalanga, South Africa
                    </p>
                    <a href="https://wa.me/27765295531" target="_blank" class="btn btn-outline" style="background: white; color: #00a651; border: 2px solid white; padding: 10px 20px; text-decoration: none; font-weight: 700; border-radius: 6px; display: inline-block;">💬 WhatsApp Us</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- CTA -->
<section style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3a2e 100%); color: white; padding: 100px 0; text-align: center;">
    <div class="container">
        <h2 style="font-size: 56px; font-weight: 900; margin-bottom: 16px;">Let's Transform Your Business</h2>
        <p style="font-size: 18px; color: rgba(255,255,255,0.95); margin-bottom: 40px;">
            Reach out today and let's discuss how Maelvo can help you achieve your goals.
        </p>
    </div>
</section>

<?php include 'footer.php'; ?>
