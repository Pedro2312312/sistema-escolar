function calcularPcd(){
    let alunosSemPcd = parseInt(document.getElementById("alunos").value);
    let alunosComPcd = parseInt(document.getElementById("alunos_pcd").value);
    let totalDeAlunos = alunosSemPcd + alunosComPcd
    let Calculo = (alunosComPcd / totalDeAlunos)*100
    document.getElementById("total_alunos").innerText = totalDeAlunos;
    document.getElementById("percentual_pcd").innerText = Calculo.toFixed(2)
}