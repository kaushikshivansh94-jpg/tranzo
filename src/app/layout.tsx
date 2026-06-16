import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsapp";
import WelcomeScreen from "./components/WelcomeScreen";

export default function RootLayout({
children,
}:{
children: React.ReactNode;
}) {

return (

<html lang="en">

<body className="overflow-x-hidden">

<Navbar />

{children}


<FloatingWhatsApp />
<WelcomeScreen />
<Footer />

</body>

</html>

);

}