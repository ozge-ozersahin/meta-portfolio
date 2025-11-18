import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <VStack
      backgroundColor="white"
      borderRadius="md"
      overflow="hidden"
      boxShadow="md"
      align="flex-start"
      spacing={0}
    >
      <Image src={imageSrc} alt={title} />

      <VStack align="flex-start" spacing={3} p={4}>
        <Heading color="black"size="md">{title}</Heading>

        <Text fontSize="sm" color="gray.600">
          {description}
        </Text>

        <HStack spacing={2}>
          <Text color="black" fontSize="sm" fontWeight="bold">
            See more
          </Text>
          <FontAwesomeIcon color="black" icon={faArrowRight} size="1x" />
        </HStack>
      </VStack>
    </VStack>
  );
};

export default Card;
