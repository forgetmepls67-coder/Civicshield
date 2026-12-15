import Footer from './components/Footer';
import Navbar from './components/Navbar';
import About from './pages/About';
import Assistant from './pages/Assistant';
import Documents from './pages/Documents';
import Help from './pages/Help';
import Home from './pages/Home';
import Rights, { RightsCategoryPage } from './pages/Rights';
import { Link, RouterProvider, useRouter } from './router';

const ROUTES: Record<string, { element: JSX.Element }> = {
  '/': { element: <Home /> },
  '/assistant': { element: <Assistant /> },
  '/rights': { element: <Rights /> },
  '/documents': { element: <Documents /> },
  '/help': { element: <Help /> },
  '/about': { element: <About /> },
};

function RightsRoutes({ path }: { path: string }) {
  const categorySlug = path.startsWith('/rights/') ? path.slice('/rights/'.length) : null;
  if (categorySlug) {
    return <RightsCategoryPage slug={categorySlug} />;
  }
  return <Rights />;
}

function NotFound() {
  return (
    <section className="container-page flex flex-col items-center py-24 text-center">
      <p className="text-6xl font-bold text-navy-100">404</p>
      <h1 className="mt-4 font-serif text-2xl font-bold text-navy-900">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-navy-500">
        The page you are looking for does not exist or has moved.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </section>
  );
}

function Routes() {
  const { path } = useRouter();
  const route = ROUTES[path];
  let element: JSX.Element;
  if (route) {
    element = route.element;
  } else if (path.startsWith('/rights/')) {
    element = <RightsRoutes path={path} />;
  } else {
    element = <NotFound />;
  }
  return <main key={path} className="animate-fade-in">{element}</main>;
}

function Shell() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <div className="flex-1">
        <Routes />
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
