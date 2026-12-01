const map = document.getElementById("map");
const map2 = document.getElementById("map2");
const mapText = document.getElementById("mapText");
const parkingBtn = document.getElementById("parking");
const gothenburgBtn = document.getElementById("göteborg");
const varbergBtn = document.getElementById("varberg");
const kungalvBtn = document.getElementById("kungälv");
const stockholmBtn = document.getElementById("stockholm");
const malmoBtn = document.getElementById("malmö");



// gbg
gothenburgBtn.addEventListener("click", function() {
   map.src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d538296.7523375828!2d11.972408017474654!3d58.195542474166174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x464f8e67966c073f%3A0x4019078290e7c40!2zR8O2dGVib3Jn!3m2!1d57.70887!2d11.97456!4m5!1s0x465b30decff456c1%3A0x5c746460cfaee254!2sSpiken%2C%20531%2099!3m2!1d58.687996299999995!2d13.2003256!5e0!3m2!1ssv!2sse!4v1796112727222!5m2!1ssv!2sse" 


});

varbergBtn.addEventListener("click", function(){
   map.src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d1085814.2164293549!2d11.278583230871483!3d57.890724973982664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x465029e864525f1d%3A0x4019078290e7b80!2sVarberg!3m2!1d57.107118!2d12.2520907!4m5!1s0x465b30decff456c1%3A0x5c746460cfaee254!2sSpiken%2C%20531%2099!3m2!1d58.687996299999995!2d13.2003256!5e0!3m2!1ssv!2sse!4v1796128703707!5m2!1ssv!2sse" 

});


kungalvBtn.addEventListener("click", function(){
    map.src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d538170.239356516!2d11.927908798366724!3d58.203892770122806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x46455e2013b154db%3A0x650dbaf5f076f8c9!2zS3VuZ8OkbHY!3m2!1d57.869754!2d11.9740317!4m5!1s0x465b30decff456c1%3A0x5c746460cfaee254!2sSpiken%2C%20531%2099!3m2!1d58.687996299999995!2d13.2003256!5e0!3m2!1ssv!2sse!4v1796127775053!5m2!1ssv!2sse" 

});

stockholmBtn.addEventListener("click", function(){
    map.src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d1050295.1672861192!2d14.30260443265451!3d59.059466194177055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x465f763119640bcb%3A0xa80d27d3679d7766!2sStockholm!3m2!1d59.332703599999995!2d18.0656255!4m5!1s0x465b30decff456c1%3A0x5c746460cfaee254!2sSpiken%2C%20531%2099!3m2!1d58.687996299999995!2d13.2003256!5e0!3m2!1ssv!2sse!4v1796127954903!5m2!1ssv!2sse"
});

malmoBtn.addEventListener("click", function(){
    map.src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d2218063.4027551804!2d10.454156277338447!3d57.11863802114755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x465305a574c491ff%3A0xd3a905dfbd4888e5!2zTWFsbcO2!3m2!1d55.604980999999995!2d13.003822!4m5!1s0x465b30decff456c1%3A0x5c746460cfaee254!2sSpiken%2C%20531%2099!3m2!1d58.687996299999995!2d13.2003256!5e0!3m2!1ssv!2sse!4v1796128769584!5m2!1ssv!2sse" 
});