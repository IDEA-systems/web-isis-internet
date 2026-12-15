import React from 'react'

import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom'

import WebLayout from './components/web-layout'

const HomePage = React.lazy(() => import('@/components/home-page'));
const AboutPage = React.lazy(() => import('@/components/about-page'));
const CoveragePage = React.lazy(() => import('@/components/coverage-page'));
const HelpPage = React.lazy(() => import('@/components/help-page'));
const HirePage = React.lazy(() => import('@/components/hire-page'));
const GalleryPage = React.lazy(() => import('@/components/gallery-page'));

export default function App() {
  return (
    <RouterProvider
      router={
        createBrowserRouter([
          {
            path: '/',
            element: <WebLayout />,
            children: [
              {
                index: true,
                element: <HomePage />
              },
              {
                path: "nosotros",
                element: <AboutPage />
              },
              {
                path: "ayuda",
                element: <HelpPage />
              },
              {
                path: "cobertura",
                element: <CoveragePage />
              },
              {
                path: "contratar",
                element: <HirePage />
              },
              {
                path: "galeria",
                element: <GalleryPage />
              }
            ]
          },
        ])
      }
    />
  );
}
