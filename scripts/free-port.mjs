// AM 22/Dec/26 - урок всегда открывается на localhost:3030: перед запуском
// гасим прошлые серверы Slidev, иначе он уходит на 3031, 3032 и так далее.
import { execSync } from 'node:child_process'

const PORTS = [ 3030, 3031, 3032, 3033, 3034, 3035 ]

// Тихо выполнить команду: нас интересует вывод, а не код возврата.
function run( cmd ) {
    try {
        return execSync( cmd, { encoding: 'utf8', stdio: [ 'ignore', 'pipe', 'ignore' ] } )
    } catch {
        return ''
    }
}

// Кто слушает порт. Возвращает номера процессов.
function listeners( port ) {
    const pids = new Set()
    if ( process.platform === 'win32' ) {
        // состояние ("LISTENING") не проверяем: на локализованной Windows оно своё
        for ( const line of run( 'netstat -ano' ).split( '\n' ) ) {
            const cols = line.trim().split( /\s+/ )
            if ( cols.length < 5 || !cols[ 1 ].endsWith( `:${port}` ) ) continue
            const pid = cols[ cols.length - 1 ]
            if ( pid && pid !== '0' ) pids.add( pid )
        }
    } else {
        for ( const pid of run( `lsof -t -i :${port} -sTCP:LISTEN` ).split( '\n' ) ) {
            if ( pid.trim() ) pids.add( pid.trim() )
        }
    }
    return [ ...pids ]
}

// Это наш сервер, а не чужая программа на том же порту?
function isNode( pid ) {
    if ( process.platform !== 'win32' ) return true
    return run( `tasklist /FI "PID eq ${pid}" /FO CSV /NH` ).toLowerCase().includes( 'node.exe' )
}

// Остановить процесс по номеру.
function kill( pid ) {
    if ( process.platform === 'win32' ) run( `taskkill /PID ${pid} /F` )
    else run( `kill -9 ${pid}` )
}

let stopped = 0
for ( const port of PORTS ) {
    for ( const pid of listeners( port ) ) {
        if ( !isNode( pid ) ) {
            console.log( `порт ${port} занят не нашим процессом (${pid}) - не трогаю` )
            continue
        }
        kill( pid )
        console.log( `остановлен прошлый сервер на порту ${port}` )
        stopped += 1
    }
}

if ( stopped === 0 ) console.log( 'свободно, запускаю' )
