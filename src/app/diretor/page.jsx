import { verificarAcesso } from "@/lib/auth";

export default async function Diretor() {
    await verificarAcesso(['diretor']);
    return (
        <div>Painel do Diretor</div>
    );
}