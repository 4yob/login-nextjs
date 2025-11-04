import { verificarAcesso } from "@/libs/auth";

export default async function Professor() {
    await verificarAcesso(['professor']);
    return (
        <div>Painel do Professor</div>
    );
}