import { Box,  Center, Heading, Input, VStack } from "@chakra-ui/react"
import { Button } from "./Button"
import { login } from "../services/login"

export const Card = () => {
    return (
        <>
        <Box minHeight='100vh' background='#9413dc' padding='25px' >
        <Center>
          <Box background='#ffffff' borderRadius='25px' padding='15px' width='500px'>
          
          <Center color='#000'>
            <Heading size="2xl" >Login</Heading>
          </Center>
        
        <VStack mt="20px">
          <Input placeholder='email' size='md' />
          <Input placeholder='password' size='md' type='password' />
          <Button onClick={ login } label='Login' />         
        </VStack>

        </Box>
        </Center>        
      </Box>
      </>
    )
}