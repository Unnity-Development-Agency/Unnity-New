import { routeMap } from "./paths.mjs";

export const folderKeys = ["/services","/industry","/work","/blog"];
export const virtualFolders = [
  {key:"/industry",name:"Industry",folder:true},
  {key:"/work",name:"Work",folder:true},
];
export function managerRows(data) {
  const {publicPath} = routeMap(data.routes,data.markets.map(m=>m.slug));
  const pages = [...data.rows,...virtualFolders].filter(row=>row.key!=="/").map(row=>({
    ...row,url:publicPath(row.key),
    group:folderKeys.includes(row.key)?"Root folders":row.title?"Service URLs":
      row.group==="Industries"?"Industry URLs":["Countries","Cities"].includes(row.group)?"Location URLs":"Other pages",
  }));
  const groups = ["Root folders","Service URLs","Industry URLs","Location URLs","Other pages"];
  return [...groups.flatMap(group=>pages.filter(r=>r.group===group)),
    {key:"@redirects",name:"Redirect manager",group:"Redirects"}];
}

export function pageKeys({rows,locations}) {
  const keys = new Set(rows.filter(r=>r.group!=="Countries").map(r=>r.key));
  const services = rows.filter(r=>r.title);
  for (const loc of locations.slice(1)) {
    for (const service of services) keys.add(loc.prefix+service.key.slice("/services".length));
  }
  return keys;
}

export function mapping(data) {
  return routeMap(data.routes,data.markets.map(m=>m.slug));
}
