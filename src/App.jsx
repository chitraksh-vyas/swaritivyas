import Ambient from './components/Ambient'
import FloatingBalloonsBackground from './components/FloatingBalloonsBackground'
import ClickSparkles from './components/ClickSparkles'
import MusicButton from './components/MusicButton'
import Hero from './components/Hero'
import Cake from './components/Cake'
import Storybook from './components/Storybook'
import Balloons from './components/Balloons'
import Party from './components/Party'
import Wishes from './components/Wishes'
export default function App() {
  return (<><Ambient /><FloatingBalloonsBackground /><ClickSparkles /><MusicButton /><main className="relative z-10"><Hero /><Cake /><Storybook /><Balloons /><Party /><Wishes /></main>
    <footer className="relative z-10 text-center py-10 text-sm">Made with love ✦</footer></>)
}
