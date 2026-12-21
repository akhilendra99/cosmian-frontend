import { Brand } from "./Brand";
import { navigation, services } from "./content";

export function Footer() {
  const groups = [
    { title:"Quick links", links:navigation },
    { title:"Services", links:services.map(s=>[s.title,"show-"+s.id]) },
    { title:"Contact", links:[["Contact our team","contact"],["Start a project","project"]] },
  ];
  return <footer className="container footer"><div className="footer-top">
    <div className="footer-intro"><Brand/><p>Your Vision. Our Technology.<br/>Extraordinary Results.</p></div>
    {groups.map(({title,links})=><div key={title}><h2>{title}</h2><ul>{links.map(([label,id])=><li key={id}><a href={"#"+id}>{label}</a></li>)}</ul></div>)}
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} COSMIAN TECHNOLOGIES. All rights reserved.</span>
    <div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms &amp; Conditions</a></div>
  </div></footer>;
}
