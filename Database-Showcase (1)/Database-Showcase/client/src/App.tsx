import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/Home";
import Teachers from "@/pages/Teachers";
import Timetable from "@/pages/Timetable";
import Wishes from "@/pages/Wishes";
import Classes from "@/pages/Classes";
import Resources from "@/pages/Resources";
import UEs from "@/pages/UEs";
import History from "@/pages/History";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/teachers" component={Teachers} />
      <Route path="/timetable" component={Timetable} />
      <Route path="/wishes" component={Wishes} />
      <Route path="/classes" component={Classes} />
      <Route path="/resources" component={Resources} />
      <Route path="/ues" component={UEs} />
      <Route path="/history" component={History} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
