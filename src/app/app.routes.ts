import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Users } from './components/users/users';
import { AttDirectives } from './components/att-directives/att-directives';
import { Register } from './components/register/register';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'about',component:About},
    {path:'users',component:Users},
    {path:'att',component:AttDirectives},
    {path:'register',component:Register},
    {path:'**',component:About},
];
