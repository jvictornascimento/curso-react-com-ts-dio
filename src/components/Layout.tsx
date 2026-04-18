import { Footer } from "./Footer"
import { Header } from "./Header/Header"

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
        <Header />
        {children}
        <Footer />
    </>

)
}  