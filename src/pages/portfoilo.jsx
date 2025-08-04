import styled from "styled-components";
import PageHeader from "../components/pageHeader";
import { Section, Container } from "./about";
import Richforth from "../assets/images/richforth.jpeg";
import Jodna from "../assets/images/jodna images.jpg";
import Kadosh from "../assets/images/kadosh.jpeg";
import ProjectCard from "../components/projectCard";

const Portfoilo = () => {
  const works = [
    {
      skill: "Frontend engineer",
      title: "Jodna Technologies",
      date: "Jun 2023 - Sep 2024",
      img: Jodna,
      link: "https://www.jodnatechnologies.com/",
    },
    {
      skill: "Frontend engineer",
      title: "Kadosh Mechatronics",
      date: "Mar 2023 - Nov 2023",
      img: Kadosh,
      link: "https://kadoshmechatronics.com/",
    },
    {
      skill: "Frontend engineer",
      title: "Richforth Marine and Berg",
      date: "Jan 2023 - Mar 2023",
      img: Richforth,
      link: "https://richforth.com/",
    },
  ];
  return (
    <>
      <PageHeader title="Portfoilo" />
      <Container>
        <Section>
          <h2>Professional experience</h2>
          <Grid>
            {works.map((i, key) => (
              <ProjectCard key={key} data={i} />
            ))}
          </Grid>
        </Section>
      </Container>
    </>
  );
};

export default Portfoilo;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
`;
