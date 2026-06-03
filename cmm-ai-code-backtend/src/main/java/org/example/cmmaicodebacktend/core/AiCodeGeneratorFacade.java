package org.example.cmmaicodebacktend.core;


import cn.hutool.json.JSONUtil;
import dev.langchain4j.model.chat.response.ChatResponse;
import dev.langchain4j.service.TokenStream;
import dev.langchain4j.service.tool.ToolExecution;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.example.cmmaicodebacktend.ai.factory.AiCodeGeneratorServiceFactory;
import org.example.cmmaicodebacktend.ai.model.HtmlCodeResult;
import org.example.cmmaicodebacktend.ai.model.MultiFileCodeResult;
import org.example.cmmaicodebacktend.ai.model.enums.CodeGenTypeEnum;
import org.example.cmmaicodebacktend.ai.model.message.AiResponseMessage;
import org.example.cmmaicodebacktend.ai.model.message.ToolExecutedMessage;
import org.example.cmmaicodebacktend.ai.model.message.ToolRequestMessage;
import org.example.cmmaicodebacktend.core.parser.CodeParserExecutor;
import org.example.cmmaicodebacktend.core.saver.CodeFileSaverExecutor;
import org.example.cmmaicodebacktend.exception.BusinessException;
import org.example.cmmaicodebacktend.exception.ErrorCode;
import org.example.cmmaicodebacktend.ai.AiCodeGeneratorService;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;

import java.io.File;

/**
 * AI代码生成外观类，组合生成和保存功能
 */
@Service
@Slf4j
public class AiCodeGeneratorFacade {

    @Resource
    private AiCodeGeneratorService aiCodeGeneratorService;

    @Resource
    private AiCodeGeneratorServiceFactory aiCodeGeneratorServiceFactory;



    /**
     * 统一入口：根据类型生成并保存代码
     *
     * @param userMessage     用户提示词
     * @param codeGenTypeEnum 生成类型
     * @return 保存的目录
     */
    public File generateAndSaveCode(String userMessage, CodeGenTypeEnum codeGenTypeEnum,Long appId) {
        //根据appId获取对应AI 服务实例
        AiCodeGeneratorService aiCodeGeneratorService=aiCodeGeneratorServiceFactory.getAiCodeGeneratorService(appId);

        if (codeGenTypeEnum == null) {
            throw new BusinessException(ErrorCode.SYSTEM_ERROR, "生成类型为空");
        }
        return switch (codeGenTypeEnum) {
            case HTML -> {
                HtmlCodeResult result = aiCodeGeneratorService.generateHtmlCode(userMessage );
                //返回函数值
                yield CodeFileSaverExecutor.executeSaver(result, CodeGenTypeEnum.HTML,appId);
            }
            case MULTI_FILE -> {
                MultiFileCodeResult result = aiCodeGeneratorService.generateMultiFileCode(userMessage);
                yield CodeFileSaverExecutor.executeSaver(result, CodeGenTypeEnum.MULTI_FILE,appId);
            }
            default -> {
                String errorMessage = "不支持的生成类型：" + codeGenTypeEnum.getValue();
                throw new BusinessException(ErrorCode.SYSTEM_ERROR, errorMessage);
            }
        };
    }

    /**
     * 统一入口：根据类型生成并保存代码（流式）
     *
     * @param userMessage     用户提示词
     * @param codeGenTypeEnum 生成类型
     */
    public Flux<String> generateAndSaveCodeStream(String userMessage, CodeGenTypeEnum codeGenTypeEnum,Long appId) {
        if (codeGenTypeEnum == null) {
            throw new BusinessException(ErrorCode.SYSTEM_ERROR, "生成类型为空");
        }
        return switch (codeGenTypeEnum) {
            case HTML -> {
                Flux<String> codeStream = aiCodeGeneratorService.generateHtmlCodeStream(userMessage);
                yield processCodeStream(codeStream, CodeGenTypeEnum.HTML,appId);
            }
            case MULTI_FILE -> {
                Flux<String> codeStream = aiCodeGeneratorService.generateMultiFileCodeStream(userMessage);
                yield processCodeStream(codeStream, CodeGenTypeEnum.MULTI_FILE,appId);
            }
            case VUE_PROJECT -> {
                Flux<String> codeStream=aiCodeGeneratorService.generateVueProjectCodeStream(appId,userMessage);
                yield processCodeStream(codeStream, CodeGenTypeEnum.VUE_PROJECT,appId);
            }
            default -> {
                String errorMessage = "不支持的生成类型：" + codeGenTypeEnum.getValue();
                throw new BusinessException(ErrorCode.SYSTEM_ERROR, errorMessage);
            }
        };
    }

//    /**
//     * 统一入口：根据类型生成并保存代码
//     * @param userMessage
//     * @param codeGenTypeEnum
//     * @return
//     */
//    public File generateAndSaveCode(String userMessage, CodeGenTypeEnum codeGenTypeEnum){
//        if(codeGenTypeEnum==null){
//            throw new BusinessException(ErrorCode.SYSTEM_ERROR,"生成类型为空");
//        }
//        return switch (codeGenTypeEnum){
//            case HTML -> generateAndSaveHtmlCode(userMessage);
//
//            case MULTI_FILE -> generateAndSaveMultiFileCode(userMessage);
//
//            default ->{
//                String errorMessage="不支持的生成类型:"+codeGenTypeEnum.getValue();
//                throw new BusinessException(ErrorCode.SYSTEM_ERROR,errorMessage);
//            }
//        };
//    }


//    /**
//     * 统一入口：根据类型生成并保存代码（流式）
//     *
//     * @param userMessage     用户提示词
//     * @param codeGenTypeEnum 生成类型
//     */
//    public Flux<String> generateAndSaveCodeStream(String userMessage, CodeGenTypeEnum codeGenTypeEnum) {
//        if (codeGenTypeEnum == null) {
//            throw new BusinessException(ErrorCode.SYSTEM_ERROR, "生成类型为空");
//        }
//        return switch (codeGenTypeEnum) {
//            case HTML -> generateAndSaveHtmlCodeStream(userMessage);
//            case MULTI_FILE -> generateAndSaveMultiFileCodeStream(userMessage);
//            default -> {
//                String errorMessage = "不支持的生成类型：" + codeGenTypeEnum.getValue();
//                throw new BusinessException(ErrorCode.SYSTEM_ERROR, errorMessage);
//            }
//        };
//    }

    /**
     * 生成 HTML 模式的代码并保存（流式）
     *
     * @param userMessage 用户提示词
     * @return 保存的目录
     */
    private Flux<String> generateAndSaveHtmlCodeStream(String userMessage) {
        Flux<String> result = aiCodeGeneratorService.generateHtmlCodeStream(userMessage);
        // 当流式返回生成代码完成后，再保存代码
        StringBuilder codeBuilder = new StringBuilder();
        return result
                .doOnNext(chunk -> {
                    // 实时收集代码片段
                    codeBuilder.append(chunk);
                })
                .doOnComplete(() -> {
                    // 流式返回完成后保存代码
                    try {
                        String completeHtmlCode = codeBuilder.toString();
                        HtmlCodeResult htmlCodeResult = CodeParser.parseHtmlCode(completeHtmlCode);
                        // 保存代码到文件
                        File savedDir = CodeFileSaver.saveHtmlCodeResult(htmlCodeResult);
                        log.info("保存成功，路径为：" + savedDir.getAbsolutePath());
                    } catch (Exception e) {
                        log.error("保存失败: {}", e.getMessage());
                    }
                });
    }

    /**
     * 生成多文件模式的代码并保存（流式）
     *
     * @param userMessage 用户提示词
     * @return 保存的目录
     */
    private Flux<String> generateAndSaveMultiFileCodeStream(String userMessage) {
        Flux<String> result = aiCodeGeneratorService.generateMultiFileCodeStream(userMessage);
        // 当流式返回生成代码完成后，再保存代码
        StringBuilder codeBuilder = new StringBuilder();
        return result
                .doOnNext(chunk -> {
                    // 实时收集代码片段
                    codeBuilder.append(chunk);
                })
                .doOnComplete(() -> {
                    // 流式返回完成后保存代码
                    try {
                        String completeMultiFileCode = codeBuilder.toString();
                        MultiFileCodeResult multiFileResult = CodeParser.parseMultiFileCode(completeMultiFileCode);
                        // 保存代码到文件
                        File savedDir = CodeFileSaver.saveMultiFileCodeResult(multiFileResult);
                        log.info("保存成功，路径为：" + savedDir.getAbsolutePath());
                    } catch (Exception e) {
                        log.error("保存失败: {}", e.getMessage());
                    }
                });
    }


    /**
     * 生成HTML模式的代码并保存
     * @param userMessage
     * @return
     */
    private File generateAndSaveHtmlCode(String userMessage){
        HtmlCodeResult result=aiCodeGeneratorService.generateHtmlCode(userMessage);
        return CodeFileSaver.saveHtmlCodeResult(result);
    }

    /**
     * 生成多文件模式的代码并保存
     * @param userMessage
     * @return
     */
    private File generateAndSaveMultiFileCode(String userMessage){
        MultiFileCodeResult result=aiCodeGeneratorService.generateMultiFileCode(userMessage);
        return CodeFileSaver.saveMultiFileCodeResult(result);
    }

    /**
     * 通用流式代码处理方式
     * @param codeStream
     * @param codeGenTypeEnum
     * @return
     */
    private Flux<String> processCodeStream(Flux<String> codeStream,CodeGenTypeEnum codeGenTypeEnum,Long appId){
        StringBuilder codeBuilder=new StringBuilder();
        return codeStream.doOnNext(chunk -> {
           //实时收集代码片段
           codeBuilder.append(chunk);
        }).doOnComplete(()->{
            //流式返回完成后保存代码
            try{
                String completeCode=codeBuilder.toString();
                //System.out.println(completeCode);
                //使用执行器解析代码
                Object parseResult= CodeParserExecutor.executeParser(completeCode,codeGenTypeEnum);
                //使用执行器保存代码
                File savedDir= CodeFileSaverExecutor.executeSaver(parseResult,codeGenTypeEnum,appId);
                log.info("保存成功，路径为:{}",savedDir.getAbsolutePath());
            }catch (Exception e){
                log.error("保存失败:{}",e.getMessage());
            }
        });

    }


    /**
     * 将TokenStream转换为Flux<String>，并传递给工具调用</String>
     * @param tokenStream
     * @return
     */
    private Flux<String> processTokenStream(TokenStream tokenStream){
        return Flux.create(sink->{
           tokenStream.onPartialResponse((String partialResponse)->{
               //生成ai恢复消息格式化
               AiResponseMessage aiResponseMessage=new AiResponseMessage(partialResponse);
               sink.next(JSONUtil.toJsonStr(aiResponseMessage));
           }).onPartialToolExecutionRequest((index,tooExecutionRequest)->{
               //生成ai工具调用消息格式化
               ToolRequestMessage toolRequestMessage=new ToolRequestMessage(tooExecutionRequest);
               sink.next(JSONUtil.toJsonStr(toolRequestMessage));
           }).onToolExecuted((ToolExecution toolExection)->{
               ToolExecutedMessage toolExecutedMessage=new ToolExecutedMessage(toolExection);
               sink.next(JSONUtil.toJsonStr(toolExecutedMessage));
           }).onCompleteResponse((ChatResponse response)->{
               sink.complete();
           }).onError((Throwable error)->{
             error.printStackTrace();
             sink.error(error);
           }).start();
        });
    }
}
