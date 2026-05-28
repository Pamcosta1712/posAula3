/* Preciso de uma função capaz de receber o salário de um 
funcionário se a sua senioridade. A função terá que aplicar 
um bônus conforme a senioridade: junior = 50, pleno = 100, 
senior = 1000. A função deve retornar o salário do funcionário 
com o bônus aplicado. 

1. Entradas 

- Salário
Senioridade

2. Regras

- Senioridade: junior = 50, pleno = 100, senior = 1000
- Salário é um decimal

3. Processamento (O que a função tem que fazer)

- Se for Junior, aplicar bônus de 50
- Se for Pleno, aplicar bônus de 100
- Se for Senior, aplicar bônus de 1000

4. Saídas

- Salário do funcionário com o bônus aplicado
*/

export function adicionarBonusPorSenioridade(salario, senioridade) {
    if (senioridade === 'junior') { 
        return salario + 50;
    }
    else if (senioridade === 'pleno') {
        return salario + 100;
    }
    else if (senioridade === 'senior') {
        return salario + 1000;
    }
}


/* Preciso de uma função capaz de permitir que o usuário venda dias de férias. Basicamente
os dias de férias são calculados com base no valor bruto do salário mensal (sempre contado
como 30, independente da quantidade de dias do mês). Logo, um funcionário que ganha R$3000
por mês e quer vender 1 dia de férias, receberá R$100 (3000/30) a mais no salário do mês. A função deve receber o salário

1. Entradas 

- Salário
- Quantidade de dias de férias a serem vendidos

2. Regras

- O valor do dia de férias é calculado como salário / 30
- Funcionário poderá vender no máximo 30 dias de férias por ano
- Salário é um decimal positivo

3. Processamento (O que a função tem que fazer)

- Calcular o valor que o funcionário receberá por cada dia de férias vendido
- Calcular o valor total a ser adicionado ao salário do mês com base na quantidade de dias
 de férias vendidos
- Salário Bruto / 30 = Salário Diário
- Salário Diário * Quantidade de dias de férias vendidos = Valor total a ser adicionado 
ao salário do mês

4. Saídas

- Valor a receber pela venda dos dias de férias
- Salário do funcionário com o valor das férias vendidas adicionado
*/

 export function venderFerias(salario, diasVendidos) {
    //Regras
    if (diasVendidos < 1 || diasVendidos > 30) {
        throw new Error('A quantidade de dias de férias vendidos deve ser entre 1 e 30.');
    }

    //Processamento
    const valorDiaFerias = salario / 30;
    const valorTotalFeriasVendidas = valorDiaFerias * diasVendidos;
    return salario + valorTotalFeriasVendidas;
 }      


