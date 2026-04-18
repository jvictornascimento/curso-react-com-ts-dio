import { Provider } from "./components/ui/provider"
import { Box, Button, ButtonGroup, Card, Center, Input } from "@chakra-ui/react"
import { RiArrowRightLine, RiMailLine } from "react-icons/ri"
import { login } from "./services/login";

function App() {
  return (
    <Provider>
      <Box minHeight='100vh' background='#9413dc' padding='25px' >
        <Center>
          <Box background='#ffffff' borderRadius='25px' padding='15px' width='500px'>
          <Center color='#000'>
            <h1 >Faça Login </h1>
          </Center>
          <Input placeholder='email' size='md' />
          <Input placeholder='password' size='md' type='password' />
          <Center marginTop='15px'>
            <Button onClick={login} colorPalette='teal' width='100%'>Button</Button>
          </Center>
        </Box>
        </Center>
        
      </Box>
    </Provider>
  );
}

export default App;
