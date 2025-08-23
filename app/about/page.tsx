import Header from "../components/header";
import Banner from "../components/about/banner";
import Story from "../components/about/story";
import MissionVision from "../components/about/mission-vision";

export default function About() {
    return (
        <main className="flex min-h-screen flex-col items-center bg-white">
            <Header />
            <Story />
            <MissionVision />
        </main>
    );
}