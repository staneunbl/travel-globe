import GlobeScene from "@/components/globe/GlobeScene";
import Sidebar from "@/components/globe/Sidebar";
import SplashScreen from "@/components/globe/SplashScreen";
import Image from "next/image";

export default function Home() {
  return (
    <>
     <SplashScreen />
      <GlobeScene />
      <Sidebar />
    </>
  );
}
