// import '../styles/style.scss'; //importando o scss

AOS.init();
const dataEvento = new Date("Oct 19, 2026 20:00:00");
const timeStampEvent = dataEvento.getTime();

const diaMs = 1000 * 60 * 60 * 24;
const hrMs = 1000 * 60 * 60;
const minMs = 1000 * 60

const contRegre = setInterval(function() {
    const agr = new Date();
    const timeStampAtual = agr.getTime(); //timeStamp pega a quantidade de milessegundos de 1970 até agora

    const distEvent = timeStampEvent - timeStampAtual; //quantos dias para o evento

    const diaAteOEvento = Math.floor(distEvent / diaMs); //calculo de milessegundos para dia inteiro
    const hrsFaltam = Math.floor((distEvent % (1000 * 60 * 60 * 24)) / hrMs); //calcula as hras 
    const minFal = Math.floor((distEvent % (1000 * 60 * 60)) / minMs); // calcula os minutos
    const segfal = Math.floor((distEvent % (1000 * 60)) / 1000); //calcula os segundos

    document.getElementById('contador').innerHTML = `${diaAteOEvento} dias, ${hrsFaltam} horas, ${minFal} minutos e ${segfal} segundos`

    if (distEvent < 0){
        clearInterval(contRegre);
        document.getElementById('contador').innerHTML = `Eventos expirado`;
    }
}, 1000)

//1000 milessegundos = 1 segundo
// 60 * 60 = 1 hra
// 24 = 1 dia 