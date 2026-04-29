//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=240; timeIni=240; timeBon=0;
var successes=0; successesMax=4; attempts=0; attemptsMax=1;
var score=0; scoreMax=4; scoreInc=1; scoreDec=1
var typeGame=0;
var tiTime=true;
var tiTimeType=2;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=false;
var tiScore=true;
var startTime;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#FF8000";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fResp="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk="¡Muy bien! Has comprendido la importancia de cuidar la salud bucodental."; messageTime="Se ha acabado el tiempo. Revisa tus respuestas y vuelve a intentarlo."; messageError="Algunas respuestas no son correctas. Revisa y vuelve a intentarlo."; messageErrorG="Algunas respuestas no son correctas. Revisa y vuelve a intentarlo."; messageAttempts="Has alcanzado el número de intentos. Revisa y vuelve a intentarlo."; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="YWN0Mw=="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var tags=["¿Es normal perder los dientes con la edad?","¿Qué puede dificultar el acceso al dentista en zonas rurales?","¿Qué mejora una buena salud bucodental?","¿Qué actitud es importante para mejorar la salud oral?"];
var answers1=["MU5v","MFPDrQ=="];
var answers2=["MUxhIGRpc3RhbmNpYSB5IGZhbHRhIGRlIHRyYW5zcG9ydGU=","MFRlbmVyIG11Y2hvIHRpZW1wbyBsaWJyZQ=="];
var answers3=["MUxhIGFsaW1lbnRhY2nDs24geSBlbCBiaWVuZXN0YXIgZ2VuZXJhbA==","MFNvbG8gbGEgZXN0w6l0aWNh"];
var answers4=["MVF1ZXJlciBjdWlkYXJzZQ==","MElnbm9yYXIgZWwgcHJvYmxlbWE="];
var ans=[answers1,answers2,answers3,answers4];
var err=["No es correcto. Los dientes no se pierden por la edad, sino por enfermedades prevenibles.","No es correcto. La distancia y el transporte dificultan ir al dentista.","No es correcto. También mejora la alimentación y evita el dolor.","No es correcto. Es importante querer cuidarse para mejorar los hábitos."];
var ima=["","","",""];
var mp4=["","","",""];
var ogv=["","","",""];
var alt=["","","",""];
var info=["","","",""];
var indexTag=0; actualAnswers=[]; dirMedia="act3_resources/media/";
var tiRandOrder=false;
var iT=0;var r_order=[];
var r_ans=[];var r_pos=[];var r_checks=[];var minSuccesses=4;
colorText="#000000";colorButton="#0099FF";colorBack="#FFFFFF";colorSele="#DEEDFE";tiAval=true;
fMenssage="Verdana, Geneva, sans-serif";fActi="Verdana, Geneva, sans-serif";fEnun="Verdana, Geneva, sans-serif";
