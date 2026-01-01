import { redisConnect } from "./config/redis.js";
import prompt from "prompt-sync";

const redisClient = await redisConnect();

const addInfo = async ()=>{

    //Pede os valores para o usuario
    const promptSync = prompt();
    const key = promptSync("Digite o nome da Chave (ou 'sair' ou 'exit' ou 'q' para encerrar): ");
    
    // Verifica se o usuario quer sair
    if (key === "sair" || key === "exit" || key === "q") {
        console.log("Encerrando programa...");
        return "exit";
    }
    
    const value = promptSync("Digite o valor da Chave: ");

    //Testa se os valores sao vazios
    if (!key || !value) {
        console.log("Chave ou Valor nao pode ser vazio. Tente novamente. \n");
        return await addInfo();
    }

    //Testa se a chave ja existe
    if(await redisClient.exists(key)){
        console.log("Chave ja existe! Deseja atualizar o valor? (s/n) \n");
        const answer = promptSync("Digite s para sim e n para nao: ");
        if(answer === "s"){
            await redisClient.set(key, value);
            console.log(`Chave: ${key} e Valor: ${value}`);
        }
    } else {
        await redisClient.set(key, value);
        console.log(`Chave: ${key} e Valor: ${value} \n`);
    }

    //Pede ao usuario se ele deseja adicionar mais uma chave
    console.log("Deseja adicionar mais uma chave? (s/n) \n");
    const answer = promptSync("Digite s para sim e n para nao: ");
    if(answer === "s"){
        const result = await addInfo();
        if (result === "exit") return "exit";
    }
    return;
}

const result = await addInfo();
await redisClient.quit();

if (result === "exit") {
    console.log("Conexao com Redis encerrada. \n");
}
