//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=60; timeIni=60; timeBon=0;
var successes=0; successesMax=5; attempts=0; attemptsMax=1;
var score=0; scoreMax=1; scoreInc=1; scoreDec=1
var typeGame=0;
var tiTime=true;
var tiTimeType=2;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=false;
var tiAttempts=false;
var tiScore=true;
var startTime;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#FF8000";colorLeave="#000000";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk="“¡Muy bien! Has identificado correctamente cómo los hábitos influyen en la salud bucodental. ¡Sigue así!”"; messageTime="Se ha terminado el tiempo"; messageError="“Algunas respuestas no son correctas. Piensa en cómo cada hábito afecta a la salud bucodental y vuelve a intentarlo.”"; messageErrorG="“Algunas respuestas no son correctas. Piensa en cómo cada hábito afecta a la salud bucodental y vuelve a intentarlo.”"; messageAttempts="Intentos"; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="YWN0Mg=="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var joinPar=[["Tm8gY2VwaWxsYXJzZSBsb3MgZGllbnRlcw==", "QXBhcmljacOzbiBkZSBjYXJpZXM="],["Q2VwaWxsYXJzZSBkZXNwdcOpcyBkZSBjYWRhIGNvbWlkYQ==", "Qm9jYSBzYW5h"],["Tm8gYWN1ZGlyIGFsIGRlbnRpc3RhIHBvciBtaWVkbw==", "UHJvYmxlbWFzIGFncmF2YWRvcw=="],["Q29tZXIgc29sbyBhbGltZW50b3MgYmxhbmRvcyBwb3IgZG9sb3I=", "TWFsYSBhbGltZW50YWNpw7Nu"],["VXNhciBwcsOzdGVzaXMgY29ycmVjdGFtZW50ZQ==", "TWVqb3JhIGxhIGNhbGlkYWQgZGUgdmlkYQ=="]];
var c=[[25,19],[33,9],[31,19],[38,17],[27,25]];
var con1=["No cepillarse los dientes","Cepillarse después de cada comida","No acudir al dentista por miedo","Comer solo alimentos blandos por dolor","Usar prótesis correctamente"];
var con2=["Aparición de caries","Boca sana","Problemas agravados","Mala alimentación","Mejora la calidad de vida"];
var sel1=""; join1=[]; join2=[];
colorText="#000000";colorButton="#0099FF";colorBack="#FFFFFF";colorSele="#DEEDFE";tiAval=true;
fMenssage="Verdana, Geneva, sans-serif";fActi="Verdana, Geneva, sans-serif";fEnun="Verdana, Geneva, sans-serif";
