import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { X, Download, Copy, Check } from 'lucide-react'

export default function ShareModal({ onClose }) {
  const url = window.location.origin + window.location.pathname // the REAL URL this page is served from
  const [qr, setQr] = useState('')
  const [copied, setCopied] = useState(false)
  const isLocal = /^(localhost|127\.|192\.168\.|10\.)/.test(window.location.hostname)

  useEffect(() => {
    QRCode.toDataURL(url, { width: 720, margin: 2, errorCorrectionLevel: 'H',
      color: { dark: '#b0175a', light: '#ffffff' } }).then(setQr)
  }, [url])

  const copy = async () => {
    try { await navigator.clipboard.writeText(url) }
    catch {
      const t = document.createElement('textarea'); t.value = url
      document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }
  const download = () => {
    const a = document.createElement('a'); a.href = qr; a.download = 'mekkee-love-scanner-qr.png'; a.click()
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="glass modal" onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <h2 className="serif">Share this surprise 💌</h2>
        <p className="muted">Scan with another phone to open it.</p>
        <div className="qr-frame">{qr ? <img src={qr} alt="QR code for this website" /> : <div className="qr-skel" />}</div>
        <p className="url">{url}</p>
        {isLocal && <p className="warn">You're on a local address — this QR only works on your own network. Deploy first, then open the live site and use Share there.</p>}
        <div className="row">
          <button className="btn ghost" onClick={download} disabled={!qr}><Download size={18} /> Download QR</button>
          <button className="btn ghost" onClick={copy}>{copied ? <Check size={18} /> : <Copy size={18} />} {copied ? 'Copied!' : 'Copy Link'}</button>
        </div>
      </div>
    </div>
  )
}
