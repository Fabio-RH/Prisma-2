export interface Contacts{
    id: string;
    name: string;
    email: string;
    phone: string;
    userId?: string;
}

    export interface ContactsCreate{
    name: string;
    email: string;
    phone: string;
    userEmail: string;

    }

    // A interface ContactRepository define os métodos que um repositório de contatos deve implementar. Ela inclui métodos para criar um contato e para verificar se já existe um contato com o mesmo email ou telefone. Comentários adicionais indicam que futuras implementações podem incluir métodos para buscar por ID, atualizar e deletar contatos.  
export interface ContactsCreateData {
    name: string;
    email: string;
    phone: string;
    userId: string;
}

export interface ContactsRepository {
    // O método create é responsável por criar um novo contato. Ele recebe um objeto do tipo ContactCreateData, que contém os dados necessários para criar um contato (como nome, email, telefone e o ID do usuário ao qual o contato pertence). O método retorna uma Promise que resolve para um objeto do tipo Contact, representando o contato criado.
    create(data: ContactsCreateData): Promise<Contacts>;
    findByEmailOrPhone(email: string, phone: string): Promise<Contacts | null>;
    findAllContacts(userId: string): Promise<Contacts[]>;
    updateContact({ id, name, email, phone }: Contacts): Promise<Contacts>;
    delete(id: string): Promise<boolean>;
    // findById(id: string): Promise<Contact | null>;
    // update(id: string, updatedContact: Partial<Omit<Contact, 'id'>>): Promise<Contact | null>;
    
}


