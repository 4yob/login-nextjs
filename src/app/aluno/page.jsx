import { verificarAcesso } from "@/lib/auth";

export default async function Aluno() {
    await verificarAcesso(['aluno']);
    return (
        <div>Área do Aluno</div>
    );
}