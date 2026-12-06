const fs=require('fs'),vm=require('vm');const ctx={window:{},console};ctx.TOPICS=undefined;vm.createContext(ctx);
ctx.window=ctx;for(const f of process.argv.slice(2))vm.runInContext(fs.readFileSync(f,'utf8'),ctx);console.log((ctx.TOPICS||[]).length,'topics',(ctx.TOPICS||[]).map(t=>t.id).join(' '))
