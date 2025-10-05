import { Outlet, createRootRoute } from '@tanstack/react-router'
import Header from '@/components/Header'
import Footer from '@/components/Footer'


export const Route = createRootRoute({
  component: () => (
    <>
      <div className='flex flex-col min-h-[100vh]'>
        <Header />
        <div className='flex-grow max-w-6xl mx-auto px-6 w-full'>
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  ),
})
