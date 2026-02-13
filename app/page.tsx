import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Sanctuary } from "@/components/Sanctuary";
import { Travellers } from "@/components/Travellers";
import { Footer } from "@/components/Footer";

export default function Page() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Sanctuary />
                <Travellers />
            </main>
            <Footer />
        </>
    );
}