import {Toaster} from "@/components/ui/sonner";
import {TooltipProvider} from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import {Route,Switch} from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import {ThemeProvider} from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Policy from "./pages/Policy";
import {SectorPage} from "./components/Sectors";
import {pages} from "./lib/business";
import {useEffect} from "react";
function Router(){useEffect(()=>{const page=pages.find(p=>"/"+p.slug===window.location.pathname);const name=page?.title||({"/about":"About","/services":"Services","/contact":"Business Inquiry","/privacy-policy":"Privacy Policy","/trade-compliance-policy":"Trade Compliance Policy"} as Record<string,string>)[window.location.pathname];document.title=name?name+" | ROOT FZE":"ROOT FZE | International Trading & Technology Supply";},[]);return <Switch><Route path="/" component={Home}/><Route path="/about" component={About}/><Route path="/services" component={Services}/><Route path="/contact" component={Contact}/><Route path="/privacy-policy"><Policy kind="privacy"/></Route><Route path="/trade-compliance-policy"><Policy kind="trade"/></Route>{pages.map(page=><Route key={page.slug} path={"/"+page.slug}><SectorPage page={page}/></Route>)}<Route component={NotFound}/></Switch>}
export default function App(){return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster/><Router/></TooltipProvider></ThemeProvider></ErrorBoundary>}
