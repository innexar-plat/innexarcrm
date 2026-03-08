import Link from 'next/link';
import { ContentContainer } from '../../_components/ui/layout/ContentContainer';

export const dynamic = 'force-dynamic';

export default function Planos() {
  return (
    <ContentContainer>
      <div className="flex flex-col items-center justify-center min-h-[80vh] py-20">
        <h1 className="text-4xl font-bold mb-4 font-gabarito">Nossos Planos</h1>
        <p className="text-lg text-gray-600 mb-12 text-center max-w-2xl font-inter">
          Escolha o plano ideal para alavancar suas vendas e gerenciar seu
          relacionamento com clientes de forma profissional.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
          {/* Plano Básico */}
          <div className="flex flex-col p-8 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-2xl font-semibold mb-2 font-gabarito">Starter</h2>
            <p className="text-gray-500 mb-6 font-inter">Ideal para autônomos e pequenas equipes.</p>
            <div className="text-4xl font-bold mb-6 font-gabarito">
              R$ 97 <span className="text-lg text-gray-500 font-normal">/mês</span>
            </div>
            <ul className="mb-8 flex-1 space-y-4 font-inter">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Até 3 usuários
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Gestão de contatos básica
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> 1 Pipeline de vendas
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Suporte por email
              </li>
            </ul>
            <Link
              href="http://localhost:3001/signup?plan=starter"
              className="w-full py-3 px-4 bg-gray-100 text-gray-800 font-semibold rounded-lg text-center hover:bg-gray-200 transition-colors"
            >
              Começar Grátis
            </Link>
          </div>

          {/* Plano Profissional (Destaque) */}
          <div className="flex flex-col p-8 bg-blue-50 border-2 border-blue-500 rounded-2xl shadow-md relative transform scale-105">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
              MAIS POPULAR
            </div>
            <h2 className="text-2xl font-semibold mb-2 font-gabarito text-blue-900">Professional</h2>
            <p className="text-blue-700/80 mb-6 font-inter">Para empresas em crescimento acelerado.</p>
            <div className="text-4xl font-bold mb-6 font-gabarito text-blue-900">
              R$ 297 <span className="text-lg font-normal text-blue-700/80">/mês</span>
            </div>
            <ul className="mb-8 flex-1 space-y-4 font-inter text-blue-900/90">
              <li className="flex items-center">
                <span className="text-blue-500 mr-2">✓</span> Até 10 usuários
              </li>
              <li className="flex items-center">
                <span className="text-blue-500 mr-2">✓</span> Automação de marketing
              </li>
              <li className="flex items-center">
                <span className="text-blue-500 mr-2">✓</span> Múltiplos Pipelines
              </li>
              <li className="flex items-center">
                <span className="text-blue-500 mr-2">✓</span> Relatórios avançados
              </li>
              <li className="flex items-center">
                <span className="text-blue-500 mr-2">✓</span> Suporte prioritário 24/7
              </li>
            </ul>
            <Link
              href="http://localhost:3001/signup?plan=professional"
              className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg text-center hover:bg-blue-700 transition-colors shadow-sm"
            >
              Assinar Professional
            </Link>
          </div>

          {/* Plano Enterprise */}
          <div className="flex flex-col p-8 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
            <h2 className="text-2xl font-semibold mb-2 font-gabarito">Enterprise</h2>
            <p className="text-gray-500 mb-6 font-inter">Soluções personalizadas para grandes operações.</p>
            <div className="text-4xl font-bold mb-6 font-gabarito">
              Personalizado
            </div>
            <ul className="mb-8 flex-1 space-y-4 font-inter">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Usuários ilimitados
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> API dedicada
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Integrações customizadas
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Single Sign-On (SSO)
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span> Gerente de conta dedicado
              </li>
            </ul>
            <Link
              href="mailto:sales@innexar.com"
              className="w-full py-3 px-4 bg-gray-900 text-white font-semibold rounded-lg text-center hover:bg-gray-800 transition-colors"
            >
              Falar com Vendas
            </Link>
          </div>
        </div>
      </div>
    </ContentContainer>
  );
}
