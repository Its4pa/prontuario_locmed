<form onSubmit="mostrardados(); return false;">
let resultado= '
    <h5>Prontuário do Paciente</h5>
    Nome: ${nome} <br>
    Idade: ${idade} <br>
    Sexo: ${sexo} <br>
    Pressão Arterial: ${pressao} <br>
    Temperatura: ${temperatura} <br>
    Frequência Cardíaca: ${frequencia} <br>
    Saturação: ${saturacao} <br>
    Evolução: ${evolucao} <br>
    Medicamento: ${medicamento} <br>
    Dosagem: ${dosagem} <br>
    Horário: ${horario} <br>
    ';

    let caixa = document.getElementbyId("resultado");
    caixa.innerHTML = resultado;
    caixa.classList.remove("d-none");

let toast = new bootstrap.Toast(document.getElementbyId('toastSucesso'));
toast.show();