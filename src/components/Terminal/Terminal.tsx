import { useState, useRef, useEffect } from 'react'
import { useHackSimStore } from '../../store/useHackSimStore'
import { runAttackSequence } from '../../sequences/attackSequence'
import { runCrackSequence } from '../../sequences/crackSequence'
import { runScanSequence } from '../../sequences/scanSequence'
import { runDownloadSequence } from '../../sequences/downloadSequence'

const COMMANDS: Record<string, (args: string[]) => { text: string; type: string }[]> = {
  help: () => [
    { text: '可用命令:', type: 'output' },
    { text: '  hack --target [IP]    - 模拟渗透攻击', type: 'output' },
    { text: '  scan --network        - 模拟网络扫描', type: 'output' },
    { text: '  crack --password      - 密码破解动画', type: 'output' },
    { text: '  download --files      - 模拟文件传输', type: 'output' },
    { text: '  shield --up           - 激活防火墙', type: 'output' },
    { text: '  clear                 - 清屏', type: 'output' },
    { text: '  help                  - 显示帮助', type: 'output' },
  ],
  hack: (args) => {
    const target = args[1] || '192.168.1.1'
    return [
      { text: `nmap -sV ${target}`, type: 'input' },
      { text: '启动 Nmap 7.94...', type: 'output' },
      { text: `扫描 ${target}...`, type: 'output' },
      { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
      { text: `主机 ${target} 已上线`, type: 'success' },
      { text: `ssh root@${target}`, type: 'input' },
      { text: 'password: ********', type: 'output' },
      { text: '访问已授权', type: 'success' },
      { text: './exploit --payload=reverse_shell', type: 'input' },
      { text: '[*] 发送载荷...', type: 'warning' },
      { text: '[+] 已获取 Shell!', type: 'success' },
    ]
  },
  scan: () => {
    runScanSequence()
    return []
  },
  crack: () => {
    runCrackSequence()
    return []
  },
  download: () => {
    runDownloadSequence()
    return []
  },
  shield: () => [
    { text: 'iptables -F && iptables -A INPUT -j DROP', type: 'input' },
    { text: '[防火墙] 清除旧规则...', type: 'output' },
    { text: '[防火墙] 加载新规则集...', type: 'output' },
    { text: '[■■■■■■■■■■■■■■■■■■■■] 100%', type: 'output' },
    { text: '[防护已激活] 所有入站连接已阻止', type: 'success' },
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

    // Support Chinese shortcuts
    const chineseMap: Record<string, string> = {
      '攻击': 'hack',
      '入侵': 'hack',
      '扫描': 'scan',
      '探测': 'scan',
      '破解': 'crack',
      '密码': 'crack',
      '下载': 'download',
      '窃取': 'download',
      '防护': 'shield',
      '防御': 'shield',
      '清除': 'clear',
      '帮助': 'help',
    }
    const mapped = chineseMap[command] || command

    const handler = COMMANDS[mapped]
    if (handler) {
      const outputs = handler(parts)
      outputs.forEach((line, i) => {
        setTimeout(() => {
          addTerminalLine({ text: line.text, type: line.type as any })
        }, i * 200)
      })
    } else {
      addTerminalLine({ text: `bash: ${command}: 命令未找到`, type: 'error' })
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
      <div ref={terminalRef} className="flex-1 overflow-y-auto text-xs leading-relaxed font-mono">
        {terminalHistory.map((line) => (
          <div key={line.id} className={lineColor(line.type)}>
            {line.text}
          </div>
        ))}
      </div>
      <div className="flex items-center text-xs mt-1 font-mono">
        <span className="text-[#00ff41] mr-2">root@hacksim:~#</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCommand(input)}
          className="flex-1 bg-transparent outline-none text-[#00ff41] caret-[#00ff41] font-mono"
          autoFocus
        />
        <span className="animate-[blink_1s_infinite]">█</span>
      </div>
    </div>
  )
}
