import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { Stack } from "./components/sections/Stack";
import { Impact } from "./components/sections/Impact";
import { Contact } from "./components/sections/Contact";

function App() {
	return (
		<main>
			<Hero />
			<About />
			<Experience />
			<Projects />
			<Stack />
			<Impact />
			<Contact />
		</main>
	);
}

export default App;
