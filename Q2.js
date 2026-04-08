let Seed=prompt("Enter Seed: ");
Seed=Number(Seed);
let N=prompt("Enter Number: ");
N=Number(N);
for(let i=0;i<3;i++){
    if (N%2==0){
        N=N/2+Seed;
    }
    else{
        N=N*3-Seed;
    }
}
if(N>=100 && N<=999){
    if(Math.floor(N/10)%10==Seed){
        alert("YES, "+N);
    }
    else{
    alert("NO, "+N);
    }
}
else{
    alert("NO, "+N);
}
