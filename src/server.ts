import fastify from 'fastify';
import type {FastifyInstance} from 'fastify';

// logger tras algumas informações de log do sistema
const app: FastifyInstance = fastify({logger: true});

app.listen(
    {
        port: 3100,
    },
    () => console.log ('Server Running...')
)