<?php
$current_page = basename($_SERVER['PHP_SELF']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Maelvo Business Enterprise - IT & Engineering Solutions</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #1a1a2e; background: white; overflow-x: hidden; }
        .container { max-width: 1300px; margin: 0 auto; padding: 0 20px; }
        
        /* Navigation */
        nav { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); box-shadow: 0 8px 32px rgba(0,0,0,0.15); position: sticky; top: 0; z-index: 1000; }
        .nav-content { display: flex; justify-content: space-between; align-items: center; padding: 16px 0; }
        .logo { font-size: 22px; font-weight: 900; color: white; text-decoration: none; letter-spacing: 1px; font-style: italic; }
        .logo-sub { font-size: 10px; letter-spacing: 2px; color: #00d46a; font-weight: 700; }
        .nav-links { display: flex; gap: 35px; list-style: none; }
        .nav-links a { text-decoration: none; color: white; font-weight: 600; font-size: 14px; transition: all 0.3s; position: relative; }
        .nav-links a:after { content: ''; position: absolute; bottom: -5px; left: 0; width: 0; height: 3px; background: linear-gradient(135deg, #00a651, #00d46a); transition: width 0.3s; border-radius: 2px; }
        .nav-links a:hover { color: #00d46a; }
        .nav-links a:hover:after { width: 100%; }
        .nav-links a.active { color: #00d46a; }
        .nav-links a.active:after { width: 100%; }
        .nav-cta { background: linear-gradient(135deg, #00a651, #00d46a); color: white; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 14px; transition: all 0.3s; box-shadow: 0 8px 20px rgba(0, 166, 81, 0.3); }
        .nav-cta:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0, 166, 81, 0.4); }
        
        /* Utils */
        .btn { padding: 14px 36px; border-radius: 8px; font-weight: 700; text-decoration: none; display: inline-block; transition: all 0.3s; border: none; cursor: pointer; font-size: 15px; }
        .btn-primary { background: linear-gradient(135deg, #00a651, #00d46a); color: white; box-shadow: 0 8px 20px rgba(0, 166, 81, 0.3); }
        .btn-primary:hover { transform: translateY(-4px); box-shadow: 0 12px 35px rgba(0, 166, 81, 0.4); }
        .btn-secondary { background: linear-gradient(135deg, #1a1a2e, #16213e); color: white; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2); }
        .btn-secondary:hover { transform: translateY(-4px); box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3); }
        .btn-outline { background: transparent; color: #1a1a2e; border: 2px solid #00a651; }
        .btn-outline:hover { background: #00a651; color: white; }
        
        .grid { display: grid; gap: 24px; }
        .grid-2 { grid-template-columns: repeat(auto-fit, minmax(380px, 1fr)); }
        .grid-3 { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
        .grid-4 { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
        .grid-6 { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
        
        .section-title { font-size: 48px; font-weight: 900; margin-bottom: 16px; color: #1a1a2e; }
        .section-subtitle { font-size: 17px; color: #666; max-width: 600px; }
        
        /* Animations */
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(15px); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(0, 166, 81, 0.3); } 50% { box-shadow: 0 0 40px rgba(0, 166, 81, 0.6); } }
        
        .fade-in { animation: fadeInUp 0.6s ease-out; }
        .slide-left { animation: slideInLeft 0.6s ease-out; }
        .slide-right { animation: slideInRight 0.6s ease-out; }
        .float { animation: float 3s ease-in-out infinite; }
        .glow { animation: glow 3s ease-in-out infinite; }
        
        @media (max-width: 1024px) {
            .container { padding: 0 16px; }
            .section-title { font-size: 40px; }
            .grid-2 { grid-template-columns: 1fr; }
            .grid-3 { grid-template-columns: repeat(2, 1fr); }
            .grid-4 { grid-template-columns: repeat(2, 1fr); }
            .grid-6 { grid-template-columns: repeat(2, 1fr); }
        }
        
        @media (max-width: 768px) {
            .nav-links { display: none; }
            .nav-cta { padding: 10px 20px; font-size: 12px; }
            .logo { font-size: 18px; }
            .logo-sub { font-size: 8px; }
            .section-title { font-size: 32px; }
            .grid-2 { grid-template-columns: 1fr; }
            .grid-3 { grid-template-columns: 1fr; }
            .grid-4 { grid-template-columns: 1fr; }
            .grid-6 { grid-template-columns: 1fr; }
            .container { padding: 0 12px; }
        }
        
        @media (max-width: 480px) {
            .section-title { font-size: 24px; }
            .container { padding: 0 10px; }
            .logo { font-size: 16px; }
            .nav-cta { padding: 8px 16px; font-size: 11px; }
        }
    </style>
</head>
<body>
    <nav>
        <div class="container">
            <div class="nav-content">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <img src="maelvo-logo.png" alt="Maelvo Logo" style="height: 50px; width: auto;">
                    <div class="logo">Maelvo<br><span class="logo-sub">BUSINESS ENTERPRISE</span></div>
                </div>
                <ul class="nav-links">
                    <li><a href="index.php" <?php echo $current_page === 'index.php' ? 'class="active"' : ''; ?>>Home</a></li>
                    <li><a href="services.php" <?php echo $current_page === 'services.php' ? 'class="active"' : ''; ?>>Services</a></li>
                    <li><a href="about.php" <?php echo $current_page === 'about.php' ? 'class="active"' : ''; ?>>About</a></li>
                    <li><a href="contact.php" <?php echo $current_page === 'contact.php' ? 'class="active"' : ''; ?>>Contact</a></li>
                </ul>
                <a href="contact.php" class="nav-cta">Get Started</a>
            </div>
        </div>
    </nav>

