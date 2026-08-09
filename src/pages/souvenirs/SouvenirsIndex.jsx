import PageShell from '../../components/PageShell.jsx'
import BigButton from '../../components/BigButton.jsx'

export default function SouvenirsIndex() {
  return (
    <PageShell title="Souvenirs & Dossiers" emoji="🍹">
      <BigButton to="/souvenirs/polaroid" icon="camera" subtitle="Le mur photo du groupe, en direct">
        Mode Polaroid
      </BigButton>
      <BigButton to="/souvenirs/capsule" icon="backpack" color="tropical" subtitle="Message scellé, révélé plus tard">
        Capsule Temporelle
      </BigButton>
      <BigButton to="/souvenirs/qui-a-dit-ca" icon="chat" color="sun" subtitle="Devine qui a dit quoi">
        Qui a dit ça ?
      </BigButton>
      <BigButton to="/souvenirs/photos" icon="camera">
        Photos Medusa 2025
      </BigButton>
      <BigButton to="/souvenirs/vlogs" icon="music" color="coral">
        Vlogs
      </BigButton>
      <BigButton to="/souvenirs/defis" icon="trophy">
        Défis
      </BigButton>
      <BigButton to="/souvenirs/jeu" icon="backpack" color="purple" subtitle="Un dé, un défi rapide">
        Le Jeu du Schlag
      </BigButton>
      <BigButton to="/souvenirs/citations" icon="chat">
        Citations cultes
      </BigButton>
      <BigButton to="/souvenirs/dictionnaire" icon="book">
        Dictionnaire du Shlago
      </BigButton>
    </PageShell>
  )
}
