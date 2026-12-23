const path=require("node:path")
const webpack=require("webpack")
webpack([true,false].map(server=>({
mode:"production",target:server?"node":"web",entry:server?"./src/server.tsx":"./src/client.tsx",
output:{path:path.resolve(server?".":"public"),filename:server?"server.cjs":"store.js"},
resolve:{extensions:[".tsx",".ts",".js",".mjs",".json",".cjs"]},
module:{rules:[{test:/\.tsx?$/,loader:path.resolve("loader.cjs")}]},
optimization:{minimize:false},devtool:false
})),(e,s)=>{if(e||s.hasErrors()){console.log(e||s.toString({all:false,errors:true}).slice(0,1100));process.exitCode=1}else console.log("Built")})

