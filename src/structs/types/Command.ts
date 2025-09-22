import { ApplicationCommandData, ApplicationCommandSubCommand, ButtonInteraction, Collection, CommandInteraction, CommandInteractionOptionResolver, Interaction, ModalSubmitFields, ModalSubmitInteraction, StringSelectMenuInteraction } from "discord.js";
import { ExtendedClient } from "../ExtendedClient";

interface CommandProps{ 
    client: ExtendedClient,
    interaction: CommandInteraction,
    options: CommandInteractionOptionResolver
}

export type ComponetsButton = Collection<string, (Interaction: ButtonInteraction) => any>
export type ComponetsSelect = Collection<string, (Interaction: StringSelectMenuInteraction) => any>
export type ComponetsModal = Collection<string, (Interaction: ModalSubmitInteraction) => any>

interface CommandComponents {
    button?: ComponetsButton,
    selects?: ComponetsSelect,
    modals?: ComponetsModal
}

export type CommandType = ApplicationCommandData & CommandComponents & {
    run(props:  CommandProps): any
}

export class Command {
    constructor(options: CommandType){
        options.dmPermission = false;
        Object.assign(this, options)
    }
}