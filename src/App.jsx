import Ambient from './components/Ambient'
import MusicButton from './components/MusicButton'
import Hero from './components/Hero'
import Cake from './components/Cake'
import Storybook from './components/Storybook'
import Balloons from './components/Balloons'
import Party from './components/Party'
import Wishes from './components/Wishes'
export default function App() {
  return (<><Ambient /><MusicButton /><main><Hero /><Cake /><Storybook /><Balloons /><Party /><Wishes /></main>
    <footer className="text-center py-10 text-sm">Made with love ✦</footer></>)
}
