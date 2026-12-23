import { useEffect, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Container,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Heading,
  HStack,
  IconButton,
  Image,
  Link,
  SimpleGrid,
  Stack,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { FiArrowRight, FiMenu, FiYoutube } from "react-icons/fi";
import { FaFacebookF, FaTwitter } from "react-icons/fa";

const navigation = [
  { label: "Home", href: "index.html" },
  { label: "Da'wah", href: "dawa.html" },
  { label: "99 Names", href: "names.html" },
  { label: "Business", href: "bussiness.html" },
  { label: "Muslim wife", href: "muslimwife.html" },
  { label: "Muslim husband", href: "muslimhasband.html" },
  { label: "Prophet Muhammad (SAW)", href: "birth.html" },
];

const slides = [
  {
    image: "/images/3.jfif",
    eyebrow: "Guidance for life",
    title: "Dawah for the whole community",
    text: "Calling people to Islam with wisdom, kindness and beautiful preaching.",
  },
  {
    image: "/images/dawa2.jfif",
    eyebrow: "Faith in action",
    title: "Learn, serve and grow",
    text: "Discover practical guidance for family, faith, business and relationships.",
  },
  {
    image: "/images/dr zak.jfif",
    eyebrow: "Knowledge matters",
    title: "Explore authentic Islamic teachings",
    text: "Resources for learning, reflection and positive change in everyday life.",
  },
];

const cards = [
  {
    image: "/images/neighbour2.jpg",
    title: "Good neighbours",
    text: "Learn the Islamic duty of kindness, care and respect toward those around us.",
    link: "goodneigbour.html",
  },
  {
    image: "/images/business islam.jfif",
    title: "Businessing islamically",
    text: "Explore honest trade, fair dealings and the principles of ethical livelihood.",
    link: "bussiness.html",
  },
  {
    image: "/images/dawa2.jfif",
    title: "Da'wah",
    text: "Invite others to the way of Allah with wisdom and the most gracious approach.",
    link: "dawa.html",
  },
];

function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[slideIndex];

  return (
    <Box>
      <Box as="header" position="sticky" top="0" zIndex="100" bg="rgba(255,255,255,0.94)" backdropFilter="blur(12px)" borderBottom="1px solid" borderColor="gray.100">
        <Container maxW="1180px" h={{ base: "72px", md: "84px" }}>
          <Flex h="full" align="center" justify="space-between">
            <Link href="index.html" display="flex" alignItems="center" gap="3" _hover={{ textDecoration: "none" }} aria-label="Eastern Islamic Media home">
              <Image src="/images/media logo2.svg" alt="" boxSize={{ base: "52px", md: "62px" }} fit="contain" />
              <Text display={{ base: "none", lg: "block" }} color="green.800" fontWeight="800" whiteSpace="nowrap">
                Eastern Islamic Media
              </Text>
            </Link>

            <HStack as="nav" display={{ base: "none", xl: "flex" }} spacing="5" aria-label="Main navigation">
              {navigation.map((item) => (
                <Link key={item.label} href={item.href} color={item.label === "Home" ? "green.700" : "gray.600"} fontSize="sm" fontWeight="700" _hover={{ color: "green.700", textDecoration: "none" }}>
                  {item.label}
                </Link>
              ))}
            </HStack>

            <IconButton display={{ base: "flex", xl: "none" }} aria-label="Open navigation" icon={<FiMenu />} variant="ghost" colorScheme="green" onClick={onOpen} />
          </Flex>
        </Container>
      </Box>

      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerBody pt="16">
            <VStack align="stretch" spacing="5">
              {navigation.map((item) => (
                <Link key={item.label} href={item.href} px="2" py="2" borderRadius="md" color="gray.700" fontWeight="700" _hover={{ bg: "green.50", color: "green.700", textDecoration: "none" }}>
                  {item.label}
                </Link>
              ))}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <main>
        <Box as="section" position="relative" h={{ base: "520px", md: "620px" }} overflow="hidden" bg="green.900" aria-roledescription="carousel">
          {slides.map((item, index) => (
            <Image
              key={item.image}
              src={item.image}
              alt=""
              position="absolute"
              inset="0"
              w="full"
              h="full"
              fit="cover"
              opacity={index === slideIndex ? 1 : 0}
              transition="opacity 800ms ease"
              aria-hidden={index !== slideIndex}
            />
          ))}
          <Box position="absolute" inset="0" bg="linear-gradient(90deg, rgba(8,32,23,.88) 0%, rgba(8,32,23,.50) 58%, rgba(8,32,23,.12) 100%)" />
          <Container maxW="1180px" h="full" position="relative" zIndex="2">
            <Flex h="full" maxW="760px" align="center">
              <VStack align="start" spacing="5" color="white" className="hero-enter" key={slide.title}>
                <Badge bg="whiteAlpha.200" color="yellow.200" px="3" py="2" borderRadius="full" letterSpacing="2px">
                  {slide.eyebrow}
                </Badge>
                <Heading as="h1" fontSize={{ base: "44px", sm: "56px", md: "72px", lg: "82px" }} lineHeight=".96" letterSpacing="-2px">
                  {slide.title}
                </Heading>
                <Text maxW="590px" fontSize={{ base: "md", md: "xl" }} lineHeight="1.7" color="whiteAlpha.900">
                  {slide.text}
                </Text>
                <Button as="a" href="dawa.html" size="lg" bg="yellow.300" color="green.900" rightIcon={<FiArrowRight />} _hover={{ bg: "yellow.200", transform: "translateY(-2px)" }}>
                  Explore Da'wah
                </Button>
              </VStack>
            </Flex>
          </Container>
          <HStack position="absolute" zIndex="3" left="50%" bottom="7" transform="translateX(-50%)" spacing="2" aria-label="Choose slide">
            {slides.map((item, index) => (
              <Box
                as="button"
                key={item.title}
                type="button"
                w={index === slideIndex ? "12" : "8"}
                h="1"
                borderRadius="full"
                bg={index === slideIndex ? "yellow.300" : "whiteAlpha.600"}
                transition="all 200ms"
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === slideIndex ? "true" : undefined}
                onClick={() => setSlideIndex(index)}
              />
            ))}
          </HStack>
        </Box>

        <Container maxW="1180px" py={{ base: "16", md: "24" }}>
          <VStack maxW="820px" mx="auto" textAlign="center" spacing="5">
            <Text color="green.600" fontSize="sm" fontWeight="800" letterSpacing="2px" textTransform="uppercase">
              The Dawah
            </Text>
            <Heading as="h2" color="green.900" fontSize={{ base: "38px", md: "52px" }} lineHeight="1.05">
              The Dawah for life
            </Heading>
            <Text color="gray.600" fontSize={{ base: "lg", md: "xl" }} lineHeight="1.8">
              Calling others to Islam is among the greatest forms of service,
              because it involves guiding people to the Straight Path and to
              happiness in this world and the Hereafter.
            </Text>
          </VStack>
        </Container>

        <Container maxW="1180px" pb={{ base: "16", md: "24" }}>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing="6">
            {cards.map((card) => (
              <Box key={card.title} as="article" bg="white" border="1px solid" borderColor="gray.100" borderRadius="xl" overflow="hidden" boxShadow="0 12px 35px rgba(27,59,45,.07)" transition="all 180ms" _hover={{ transform: "translateY(-6px)", boxShadow: "0 18px 38px rgba(27,59,45,.13)" }}>
                <Link href={card.link} display="block" _hover={{ textDecoration: "none" }} aria-label={`Read about ${card.title}`}>
                  <Image src={card.image} alt="" w="full" h={{ base: "230px", md: "220px" }} fit="cover" />
                  <Stack p="6" spacing="4">
                    <Heading as="h3" size="lg" color="green.900">{card.title}</Heading>
                    <Text color="gray.600" lineHeight="1.7">{card.text}</Text>
                    <HStack color="green.700" fontWeight="800">
                      <Text>Learn more</Text>
                      <FiArrowRight aria-hidden="true" />
                    </HStack>
                  </Stack>
                </Link>
              </Box>
            ))}
          </SimpleGrid>
        </Container>

        <Container maxW="1180px" pb={{ base: "20", md: "28" }}>
          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={{ base: "8", lg: "16" }} alignItems="center">
            <Box>
              <Image src="/images/sister & bro.jpg" alt="Family and relatives" w="full" h={{ base: "300px", md: "430px" }} fit="cover" borderRadius="2xl" boxShadow="0 18px 50px rgba(27,59,45,.12)" />
            </Box>
            <Stack spacing="6" align="start">
              <Text color="green.600" fontSize="sm" fontWeight="800" letterSpacing="2px" textTransform="uppercase">
                Family and community
              </Text>
              <Heading as="h2" color="green.900" fontSize={{ base: "38px", md: "52px" }} lineHeight="1.08">
                Strengthen the bonds that matter
              </Heading>
              <Text color="gray.600" fontSize="lg" lineHeight="1.8">
                Islam places great importance on family ties, good neighbourliness
                and brotherhood. Nurturing these relationships builds a stronger,
                more compassionate community.
              </Text>
              <Link href="relative.html" color="green.700" fontWeight="800" display="inline-flex" alignItems="center" gap="2" _hover={{ textDecoration: "none", color: "green.800" }}>
                Explore family relationships <FiArrowRight aria-hidden="true" />
              </Link>
            </Stack>
          </SimpleGrid>
        </Container>

        <Box bg="green.900" color="white">
          <Container maxW="1180px" py={{ base: "10", md: "14" }}>
            <Flex direction={{ base: "column", md: "row" }} justify="space-between" align={{ base: "start", md: "center" }} gap="8">
              <Stack spacing="2">
                <Heading size="md">Eastern Islamic Media</Heading>
                <Text color="green.100">Knowledge, guidance and service for the community.</Text>
              </Stack>
              <HStack spacing="3" aria-label="Social media">
                <IconButton as="a" href="#" aria-label="Facebook" icon={<FaFacebookF />} variant="outline" colorScheme="green" borderColor="whiteAlpha.400" />
                <IconButton as="a" href="#" aria-label="Twitter" icon={<FaTwitter />} variant="outline" colorScheme="green" borderColor="whiteAlpha.400" />
                <IconButton as="a" href="https://www.youtube.com/channel/UCb2QjM45ELjFtBXhcrMLo3g" target="_blank" rel="noreferrer" aria-label="YouTube" icon={<FiYoutube />} variant="outline" colorScheme="green" borderColor="whiteAlpha.400" />
              </HStack>
            </Flex>
          </Container>
        </Box>
      </main>
    </Box>
  );
}

export default App;
