import type { Contacts, ContactsCreate, ContactsRepository } from '../interfaces/contacts.interface.js';
import type { UserRepository } from '../interfaces/user.interface.js';

// A classe ContactUseCase é responsável por encapsular a lógica de negócios relacionada à criação de contatos. Ela depende de um repositório de contatos (ContactRepository) para interagir com a camada de dados e de um repositório de usuários (userRepository) para validar a existência do usuário associado ao contato.
export class ContactsUseCase {
    private contactsRepository: ContactsRepository;
    private userRepository: UserRepository;

    constructor(contactsRepository: ContactsRepository, userRepository: UserRepository) {

        // O contactRepository é injetado via construtor, permitindo a flexibilidade de trocar a implementação do repositório sem alterar a lógica de negócio.  
        this.contactsRepository = contactsRepository;

        // O userRepository é injetado via construtor, permitindo a flexibilidade de trocar a implementação do repositório sem alterar a lógica de negócio.
        this.userRepository = userRepository;
    }

    // O método create é responsável por criar um novo contato. Ele recebe um objeto do tipo ContactCreate, que contém os dados necessários para criar um contato (como nome, email, telefone e o email do usuário ao qual o contato pertence).
    async create({ name, email, phone, userEmail }: ContactsCreate): Promise<Contacts> {
        // 1. Validar se o usuário (dono do contato) existe
        // Nota: No userRepository o método está escrito como 'findbyEmail'
        const user = await this.userRepository.findbyEmail(userEmail);

        // Se o usuário não for encontrado, lança um erro indicando que o usuário não existe. Isso é importante para garantir que um contato só possa ser criado para um usuário válido, evitando a criação de contatos órfãos ou associados a usuários inexistentes.
        if (!user) {
            throw new Error('User not found');
        }   
        
        // 2. Verificar se já existe um contato com o mesmo email ou telefone
        const contactsExists = await this.contactsRepository.findByEmailOrPhone(email, phone);

        if (contactsExists) {
            throw new Error('Contact with this email or phone already exists');
        }

        // 3. Criar o contato usando o repositório de contatos
        // Nota: No contactRepository o método está escrito como 'create'
        // O método create do repositório é chamado para criar o contato no banco de dados ou em qualquer outra fonte de dados. O resultado é retornado como um objeto do tipo Contact, que representa o contato criado.
        const result = await this.contactsRepository.create({
            name,
            email,
            phone,
            userId: user.id,
        });

        return result;
    }

    // O método listAllContacts é responsável por listar todos os contatos.
    async listAllContacts(userEmail: string): Promise<Contacts[]> {
        // 1. Validar se o usuário (dono dos contatos) existe
        const user = await this.userRepository.findbyEmail(userEmail);

        if (!user) {
            throw new Error('User not found');
        }

        // 2. Buscar os contatos associados ao usuário
        const contacts = await this.contactsRepository.findAllContacts(user.id);

        return contacts;
    }

    // TODO: se não for possível atualizar o contato, deve retornar um erro indicando que a atualização falhou. Isso é importante para garantir que o cliente receba feedback adequado sobre o resultado da operação de atualização.
    // Adicionalmente, a implementação do método updateContact deve incluir a lógica para verificar se o contato existe antes de tentar atualizá-lo. Se o contato não for encontrado, um erro deve ser lançado indicando que o contato não existe. Se o contato for encontrado, o método deve chamar o repositório de contatos para realizar a atualização e retornar o contato atualizado. 
    async updateContact({ id, name, email, phone }: Contacts): Promise<Contacts> {
        const data = {
            id,
            name,
            email,
            phone
        };
        return {} as Contacts; // Retorna um objeto vazio apenas para satisfazer o tipo de retorno, a implementação real deve ser feita posteriormente.
    }
    
    async delete(id: string): Promise<boolean> {
        const result = await this.contactsRepository.delete(id);
        if (!result) {
            throw new Error('Failed to delete contact');
        }           
        return true;
    }

}
