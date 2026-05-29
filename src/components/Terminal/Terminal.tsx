import { useState, useRef, useEffect } from 'react'
import { useHackSimStore } from '../../store/useHackSimStore'

const COMMANDS: Record<string, (args: string[]) => { text: string; type: string }[]> = {
  help: () => [
    { text: 'Available commands:', type: 'output' },
    { text: '  hack --target [IP]    - Simulate penetration attack', type: 'output' },
    { text: '  scan --network        - Simulate network scan', type: 'output' },
    { text: '  crack --password      - Password cracking animation', type: 'output' },
    { text: '  download --files      - Fake file transfer', type: 'output' },
    { text: '  shield --up           - Activate firewall', type: 'output' },
    { text: '  clear                 - Clear terminal', type: 'output' },
    { text: '  help                  - Show this help', type: 'output' },
  ],
  hack: (args) => {
    const target = args[1] || '192.168.1.1'
    return [
      { text: `nmap -sV ${target}`, type: 'input' },
      { text: 'Starting Nmap 7.94...', type: 'output' },
      { text: `Scanning ${target}...`, type: 'output' },
      { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
      { text: `Host ${target} is up`, type: 'success' },
      { text: `ssh root@${target}`, type: 'input' },
      { text: 'password: ********', type: 'output' },
      { text: 'Access Granted', type: 'success' },
      { text: './exploit --payload=reverse_shell', type: 'input' },
      { text: '[*] Sending payload...', type: 'warning' },
      { text: '[+] Shell obtained!', type: 'success' },
    ]
  },
  scan: () => [
    { text: 'nmap -sn 192.168.1.0/24', type: 'input' },
    { text: 'Scanning 256 hosts...', type: 'output' },
    { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
    { text: 'Found 47 active hosts', type: 'success' },
    { text: 'PORT     STATE  SERVICE', type: 'output' },
    { text: '22/tcp   open   ssh', type: 'output' },
    { text: '80/tcp   open   http', type: 'output' },
    { text: '443/tcp  open   https', type: 'output' },
    { text: '3306/tcp open   mysql', type: 'warning' },
  ],
  crack: () => [
    { text: 'hydra -l admin -P /usr/share/wordlists/rockyou.txt', type: 'input' },
    { text: 'Attempting login: admin', type: 'output' },
    { text: 'aX9#kL2$mN', type: 'output' },
    { text: 'p@ssw0rd!', type: 'output' },
    { text: 'admin123', type: 'output' },
    { text: 'R00t#2026!', type: 'success' },
    { text: '[ACCESS GRANTED] Password: R00t#2026!', type: 'success' },
  ],
  download: () => [
    { text: 'scp -r target:/classified/ ./loot/', type: 'input' },
    { text: 'DOWNLOADING: SECRET_PLANS.pdf [2.4MB]', type: 'output' },
    { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
    { text: 'DOWNLOADING: CLASSIFIED.docx [1.8MB]', type: 'output' },
    { text: '[■■■■■■■■■■■□□□□□□□□] 67%', type: 'output' },
    { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
    { text: 'DOWNLOADING: PASSWORDS.db [0.5MB]', type: 'output' },
    { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
    { text: 'Transfer complete. 3 files (4.7MB)', type: 'success' },
  ],
  shield: () => [
    { text: 'iptables -F && iptables -A INPUT -j DROP', type: 'input' },
    { text: '[FIREWALL] Flushing old rules...', type: 'output' },
    { text: '[FIREWALL] Loading new ruleset...', type: 'output' },
    { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
    { text: '[SHIELD ACTIVE] All inbound blocked', type: 'success' },
  ],
  clear: () => [],
}

export function Terminal() {
  const [input, setInput] = useState('')
  const terminalRef = useRef<HTMLDivElement>(null)
  const { terminalHistory, addTerminalLine, clearTerminal } = useHackSimStore()

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [terminalHistory])

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim()
    if (!trimmed) return

    addTerminalLine({ text: `root@hacksim:~# ${trimmed}`, type: 'input' })

    const parts = trimmed.split(' ')
    const command = parts[0].toLowerCase()

    if (command === 'clear') {
      clearTerminal()
      setInput('')
      return
    }

    const handler = COMMANDS[command]
    if (handler) {
      const outputs = handler(parts)
      outputs.forEach((line, i) => {
        setTimeout(() => {
          addTerminalLine({ text: line.text, type: line.type as any })
        }, i * 200)
      })
    } else {
      addTerminalLine({ text: `bash: ${command}: command not found`, type: 'error' })
    }

    setInput('')
  }

  const lineColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-[#00ff41]'
      case 'error': return 'text-red-500'
      case 'warning': return 'text-yellow-400'
      case 'input': return 'text-[#00ff41]'
      default: return 'text-[#00ff41] opacity-70'
    }
  }

  return (
    <div className="h-full flex flex-col p-3 pt-8">
      <div ref={terminalRef} className="flex-1 overflow-y-auto text-xs leading-relaxed">
        {terminalHistory.map((line) => (
          <div key={line.id} className={lineColor(line.type)}>
            {line.text}
          </div>
        ))}
      </div>
      <div className="flex items-center text-xs mt-1">
        <span className="text-[#00ff41] mr-2">root@hacksim:~#</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCommand(input)}
          className="flex-1 bg-transparent outline-none text-[#00ff41] caret-[#00ff41]"
          autoFocus
        />
        <span className="animate-[blink_1s_infinite]">█</span>
      </div>
    </div>
  )
}
