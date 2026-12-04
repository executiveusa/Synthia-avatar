import Image from "next/image";
import bg from "../../public/background/home-background.png";
import RenderModel from "@/components/RenderModel";
import { WizardModel } from "@/components/models/ClientModels";
import Navigation from "@/components/navigation";
import AlexNameplate from "@/components/AlexNameplate";
import AgentAlexNFTCard from "@/components/AgentAlexNFTCard";
import AgentChatDrawer from "@/components/AgentChatDrawer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between relative">
      <Image
        priority
        sizes="100vw"
        src={bg}
        alt="background-image"
        fill
        className="-z-50 w-full h-full object-cover object-center opacity-50"
      />
      <h1 className="sr-only">Alex — Agente Creativo Personal de Ivette Milo · KUPURI Media</h1>
      <div className="w-full h-screen">
        <Navigation />
        <RenderModel>
          <WizardModel />
        </RenderModel>
      </div>
      <AlexNameplate />
      <AgentAlexNFTCard />
      <AgentChatDrawer mode="public" />
    </main>
  );
}
