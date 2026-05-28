import {adicionarBonusPorSenioridade, venderFerias} from '../src/calculosTrabalhista.js';
//import {venderFerias} from '../src/calculosTrabalhista.js';
import assert from 'node:assert'

describe('Testes para a função adicionarBonusPorSenioridade', function() {
    describe ('Testes da Adição de Bônus por Senioridade', function() {

        it ('Validar que júniores recebem bônus de 50', function() {

            //Arrange (Dado que, Pré-condições)
            const salario = 4200;
            const senioridade = 'junior';

            //Act (Quando, Ação)
            const novoSalario = adicionarBonusPorSenioridade(salario, senioridade);

            //Assert (Então, Resultado Esperado- Pós Condições)
            assert.strictEqual(novoSalario, 4250);

        });

        it ('Validar que plenos recebem bônus de 100', function() {
            
            //Arrange (Dado que, Pré-condições)
            const salario = 8500;
            const senioridade = 'pleno';

            //Act (Quando, Ação)
            const novoSalario = adicionarBonusPorSenioridade(salario, senioridade);

            //Assert (Então, Resultado Esperado- Pós Condições)
            assert.strictEqual(novoSalario, 8600);
           
        });
        it ('Validar que seniores recebem bônus de 1000', function() {
            
            //Arrange (Dado que, Pré-condições)
            const salario = 12000;
            const senioridade = 'senior';

            //Act (Quando, Ação)
            const novoSalario = adicionarBonusPorSenioridade(salario, senioridade);

            //Assert (Então, Resultado Esperado- Pós Condições)
            assert.strictEqual(novoSalario, 13000);
           
        });
    });

    describe ('Testes para a função venderFerias', function() {

        it ('Validar que a venda de 1 dia de férias adiciona o valor correto ao salário', function() {
            //Arrange (Dado que, Pré-condições)
            const salario = 3000;
            const diasVendidos = 1;

            //Act (Quando, Ação)
            const novoSalario = venderFerias(salario, diasVendidos);

            //Assert (Então, Resultado Esperado- Pós Condições)
            assert.strictEqual(novoSalario, 3100);
        });

        it.only('Validar que um erro é lançado quando a quantidade de dias vendidos é menor que 1', function() {
            //Arrange (Dado que, Pré-condições)
            const salario = 3000;
            const diasVendidos = 0;

            //Act & Assert (Quando, Ação e Então, Resultado Esperado- Pós Condições)
            assert.throws(() => venderFerias(salario, diasVendidos), /A quantidade de dias de férias vendidos deve ser entre 1 e 30/);
        });
    });
});