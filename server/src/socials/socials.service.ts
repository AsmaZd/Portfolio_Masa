import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Social } from './schemas/social.schema';
import { Model } from 'mongoose';
import { CreateSocialDto } from './dto/create-social.dto';
import { UpdateSocialDto } from './dto/update-social.dto';

@Injectable()
export class SocialsService {
    constructor(
        @InjectModel(Social.name) private socialModel: Model<Social>
    ){}

    async findAll(): Promise<Social[]> {
        return this.socialModel.find().exec();
    }

    async findOne(id: string): Promise<Social | null> {
        const social = await this.socialModel.findById(id).exec();
        if(!social){
            throw new NotFoundException(`Social media with the "${id}" ID, not found`)
        }
        return social;
    }

    async create(social: CreateSocialDto): Promise<Social>{
        const createdSocial = await new this.socialModel(social);
        return createdSocial.save();
    }

    async update(id: string, social: UpdateSocialDto): Promise<Social | null>{
        const updatedSocial = await this.socialModel.findByIdAndUpdate(id, social, {returnDocument: 'after'}).exec(); 
        if(!updatedSocial){
            throw new NotFoundException(`Social with the "${id}" ID, not found`);
        }
        return updatedSocial;
    }

    async delete(id: string): Promise<Social | null>{
        const deletedSocial = await this.socialModel.findByIdAndDelete(id).exec();
        if(!deletedSocial){
            throw new NotFoundException(`Social media with the "${id}" ID, not found`)
        }
        return deletedSocial;
    }
}
