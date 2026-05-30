/**
 * Letter-based circular avatar. Shows first letter of the name.
 * Used across sidebar, lists, and delivery assignments.
 */
const COLORS = [
    '#8b5cf6', '#7c3aed', '#6d28d9', '#9333ea',
    '#a855f7', '#7e22ce', '#6366f1', '#5b21b6',
]

function colorFor(name = '') {
    let hash = 0
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
    return COLORS[Math.abs(hash) % COLORS.length]
}

export default function Avatar({ name = '?', size = 36, img = null }) {
    const letter = (name.trim()[0] || '?').toUpperCase()
    const dim = { width: size, height: size }

    if (img) {
        return <img src={img} alt={name} style={{ ...dim }} className="rounded-full object-cover border border-[#2a2545]" />
    }

    return (
        <div
            className="rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0"
            style={{ ...dim, background: colorFor(name), fontSize: size * 0.42 }}
        >
            {letter}
        </div>
    )
}
