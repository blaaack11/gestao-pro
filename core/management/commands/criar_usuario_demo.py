from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from core.models import Perfil, Banco, Repasse, NotaFiscal
from decimal import Decimal
from django.utils import timezone
from datetime import datetime, timedelta

class Command(BaseCommand):
    help = 'Cria um usuário demo com dados de teste para a aplicação'

    def handle(self, *args, **options):
        # Verifica se o usuário já existe
        if User.objects.filter(username='demo').exists():
            self.stdout.write(self.style.WARNING('Usuário demo já existe!'))
            return

        # Cria o usuário
        user = User.objects.create_user(
            username='demo',
            email='demo@example.com',
            password='123456',
            first_name='Usuário',
            last_name='Demo'
        )

        # Cria o perfil
        Perfil.objects.create(user=user, estado='São Paulo')

        # Cria alguns bancos de teste
        banks = ['Banco do Brasil', 'Caixa Econômica', 'Santander', 'Itaú', 'Bradesco']
        banco_objs = []
        for bank in banks:
            banco, created = Banco.objects.get_or_create(nome=bank)
            banco_objs.append(banco)

        # Cria repasses de teste (transferências)
        datas = [
            timezone.now().date(),
            timezone.now().date() - timedelta(days=1),
            timezone.now().date() - timedelta(days=3),
            timezone.now().date() - timedelta(days=7),
            timezone.now().date() - timedelta(days=15),
        ]
        
        valores = [Decimal('5000.00'), Decimal('3500.50'), Decimal('7200.75'), Decimal('2100.00'), Decimal('4800.25')]
        detalhes_list = [
            'Repasse mensal referente aos projetos sociais',
            'Pagamento de consultoria em gestão',
            'Investimento em infraestrutura',
            'Repasse para despesas operacionais',
            'Fundo de reserva para emergências'
        ]

        for i, (data, valor, detalhe) in enumerate(zip(datas, valores, detalhes_list)):
            Repasse.objects.create(
                data=data,
                valor=valor,
                banco=banco_objs[i % len(banco_objs)],
                usuario=user,
                detalhes=detalhe,
                id_original=1000 + i
            )

        # Cria notas fiscais de teste
        nfs = [
            {
                'data_emissao': timezone.now().date() - timedelta(days=30),
                'nf_numero': '123456',
                'municipio_servico': 'São Paulo',
                'razao_social_prestador': 'Empresa ABC Ltda',
                'cnpj_prestador': '12.345.678/0001-99',
                'razao_social_tomador': 'Prefeitura de São Paulo',
                'cnpj_tomador': '34.028.316/0001-53',
                'nome_socio': 'João Silva',
                'valor_bruto': Decimal('15000.00'),
                'nome_arquivo': 'nf_123456.pdf'
            },
            {
                'data_emissao': timezone.now().date() - timedelta(days=20),
                'nf_numero': '654321',
                'municipio_servico': 'Rio de Janeiro',
                'razao_social_prestador': 'Consultoria XYZ',
                'cnpj_prestador': '98.765.432/0001-11',
                'razao_social_tomador': 'Governo RJ',
                'cnpj_tomador': '34.028.316/0002-64',
                'nome_socio': 'Maria Santos',
                'valor_bruto': Decimal('22500.50'),
                'nome_arquivo': 'nf_654321.pdf'
            },
            {
                'data_emissao': timezone.now().date() - timedelta(days=10),
                'nf_numero': '789012',
                'municipio_servico': 'Brasília',
                'razao_social_prestador': 'Serviços Gerais Ltda',
                'cnpj_prestador': '11.111.111/0001-22',
                'razao_social_tomador': 'Ministério da Saúde',
                'cnpj_tomador': '00.394.460/0001-25',
                'nome_socio': 'Pedro Costa',
                'valor_bruto': Decimal('18750.75'),
                'nome_arquivo': 'nf_789012.pdf'
            }
        ]

        for nf_data in nfs:
            NotaFiscal.objects.create(
                usuario=user,
                data_upload=timezone.now(),
                **nf_data
            )

        self.stdout.write(self.style.SUCCESS('Usuário demo criado com sucesso!'))
        self.stdout.write(self.style.SUCCESS('Credenciais:'))
        self.stdout.write(self.style.SUCCESS('  Usuário: demo'))
        self.stdout.write(self.style.SUCCESS('  Senha: 123456'))
        self.stdout.write(self.style.SUCCESS(''))
        self.stdout.write(self.style.SUCCESS('Dados de teste criados:'))
        self.stdout.write(self.style.SUCCESS('  - 5 Repasses (Transferências)'))
        self.stdout.write(self.style.SUCCESS('  - 3 Notas Fiscais'))
        self.stdout.write(self.style.SUCCESS('  - 5 Bancos'))
